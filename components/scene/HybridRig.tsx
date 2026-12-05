"use client";
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ARTWORKS, DOORWAYS, SPACES } from "@/data/rooms";
import { EYE_HEIGHT, INSPECT_MS, clamp, easeOutCubic } from "@/lib/camera";
import { generateWalls } from "@/lib/geometry";
import { progressNearPoint, routeLength } from "@/lib/route";
import { useGallery } from "@/lib/store";

const ACCEL = 20;
const DAMPING = 7;
const MAX_SPEED = 3.2;
const RADIUS = 0.32;
const LOOK_SENSITIVITY = 0.0034;
const LOOK_SMOOTHING = 13;
const VIEW_DISTANCE = 3.4;
const CLOSE_DISTANCE = 2.1;
const GUIDE_RANGE = 7;

type Stop = { id: string; progress: number; view: THREE.Vector3; art: THREE.Vector3 };
const STOPS: Stop[] = ARTWORKS.map((art) => {
  const inward = new THREE.Vector3(Math.sin(art.rotationY), 0, Math.cos(art.rotationY));
  return {
    id: art.id,
    progress: progressNearPoint(art.position[0], art.position[2]),
    view: new THREE.Vector3(art.position[0] + inward.x * (art.viewDistance ?? VIEW_DISTANCE), EYE_HEIGHT, art.position[2] + inward.z * (art.viewDistance ?? VIEW_DISTANCE)),
    art: new THREE.Vector3(art.position[0], art.position[1], art.position[2]),
  };
}).sort((a, b) => a.progress - b.progress);

const wallBoxes = generateWalls(SPACES, DOORWAYS).map((w) => ({ x: w.x, z: w.z, hw: w.width / 2, hd: w.depth / 2 }));
const bounds = {
  minX: Math.min(...SPACES.map((sp) => sp.min[0])) + 0.4,
  maxX: Math.max(...SPACES.map((sp) => sp.max[0])) - 0.4,
  minZ: Math.min(...SPACES.map((sp) => sp.min[1])) + 0.4,
  maxZ: Math.max(...SPACES.map((sp) => sp.max[1])) - 0.4,
};
const forward = new THREE.Vector3();
const right = new THREE.Vector3();
const wish = new THREE.Vector3();

function resolveCollision(pos: THREE.Vector3, vel: THREE.Vector3) {
  pos.x = clamp(pos.x, bounds.minX, bounds.maxX);
  pos.z = clamp(pos.z, bounds.minZ, bounds.maxZ);
  for (const box of wallBoxes) {
    const dx = pos.x - box.x;
    const dz = pos.z - box.z;
    const px = box.hw + RADIUS - Math.abs(dx);
    const pz = box.hd + RADIUS - Math.abs(dz);
    if (px > 0 && pz > 0) {
      if (px < pz) { pos.x += Math.sign(dx || 1) * px; vel.x = 0; }
      else { pos.z += Math.sign(dz || 1) * pz; vel.z = 0; }
    }
  }
}

function angleTowards(current: number, target: number, amount: number) {
  let d = (target - current) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return current + d * amount;
}

export function HybridRig() {
  const { camera, gl } = useThree();
  const setTotalLength = useGallery((s) => s.setTotalLength);
  useEffect(() => setTotalLength(routeLength), [setTotalLength]);

  const pos = useRef(new THREE.Vector3(4.5, EYE_HEIGHT, 7.8));
  const vel = useRef(new THREE.Vector3());
  const yaw = useRef(0);
  const targetYaw = useRef(0);
  const lookVel = useRef(0);
  const drag = useRef<{ id: number; x: number; vx: number } | null>(null);
  const lastTurn = useRef(0);
  const lastMove = useRef(0);
  const lastInspected = useRef<string | null>(null);
  const saved = useRef({ pos: new THREE.Vector3(), yaw: 0 });
  const jump = useRef<{ from: THREE.Vector3; to: THREE.Vector3; start: number } | null>(null);
  const lastUi = useRef(0);

  useEffect(() => {
    const el = gl.domElement;
    const onDown = (e: PointerEvent) => {
      if (document.pointerLockElement === el) return;
      drag.current = { id: e.pointerId, x: e.clientX, vx: 0 };
    };
    const onMove = (e: PointerEvent) => {
      if (document.pointerLockElement === el) {
        const mx = e.movementX || 0;
        if (Math.abs(mx) > 0.5) {
          const turn = -mx * LOOK_SENSITIVITY;
          targetYaw.current += turn;
          lastTurn.current = performance.now();
          lastMove.current = performance.now();
        }
        return;
      }
      const d = drag.current;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 1) {
        const turn = -dx * LOOK_SENSITIVITY;
        targetYaw.current += turn;
        d.vx = turn;
        lastTurn.current = performance.now();
        lastMove.current = performance.now();
        d.x = e.clientX;
      }
    };
    const onUp = () => { lookVel.current = (drag.current?.vx ?? 0) * 0.18; drag.current = null; };
    const onDouble = () => { if (!document.pointerLockElement) void el.requestPointerLock?.(); };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      forward.set(-Math.sin(yaw.current), 0, -Math.cos(yaw.current));
      // inverted: scrolling down steps backward, scrolling up steps forward
      lastMove.current = performance.now();
      vel.current.addScaledVector(forward, -clamp(e.deltaY + e.deltaX, -120, 120) * 0.025);
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("dblclick", onDouble);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("dblclick", onDouble);
    };
  }, [gl]);

  useFrame((_, delta) => {
    const s = useGallery.getState();
    const dt = Math.min(delta, 1 / 30);
    const now = performance.now();

    if (s.inspectedId !== lastInspected.current) {
      if (s.inspectedId) {
        saved.current.pos.copy(pos.current);
        saved.current.yaw = yaw.current;
        useGallery.getState().setPhase("run");
      } else if (lastInspected.current && !s.returning) {
        useGallery.getState().beginReturn([pos.current.x, pos.current.y, pos.current.z]);
      }
      lastInspected.current = s.inspectedId;
    }

    if (s.jumpTo) {
      const [jx, jz] = s.jumpTo;
      jump.current = { from: pos.current.clone(), to: new THREE.Vector3(jx, EYE_HEIGHT, jz), start: now };
      useGallery.getState().clearJump();
    }

    if (s.inspectedId) {
      const art = ARTWORKS.find((a) => a.id === s.inspectedId);
      if (art) {
        const inward = new THREE.Vector3(Math.sin(art.rotationY), 0, Math.cos(art.rotationY));
        const close = Math.min(CLOSE_DISTANCE, (art.viewDistance ?? VIEW_DISTANCE) * 0.75);
        const dest = new THREE.Vector3(art.position[0] + inward.x * close, EYE_HEIGHT, art.position[2] + inward.z * close);
        const t = s.reducedMotion ? 1 : (now - s.inspectStart) / INSPECT_MS;
        const e = easeOutCubic(t);
        pos.current.lerpVectors(saved.current.pos, dest, e);
        yaw.current = angleTowards(saved.current.yaw, art.rotationY, e);
        targetYaw.current = yaw.current;
        vel.current.set(0, 0, 0);
        if (t >= 1 && s.phase !== "done") useGallery.getState().setPhase("done");
      }
    } else if (s.returning) {
      const t = s.reducedMotion ? 1 : (now - s.returnStart) / INSPECT_MS;
      const e = easeOutCubic(t);
      pos.current.copy(new THREE.Vector3(...s.returnFrom).lerp(saved.current.pos, e));
      yaw.current = angleTowards(yaw.current, saved.current.yaw, e);
      targetYaw.current = yaw.current;
      if (t >= 1) useGallery.getState().endReturn();
    } else if (jump.current) {
      const t = s.reducedMotion ? 1 : (now - jump.current.start) / 900;
      pos.current.lerpVectors(jump.current.from, jump.current.to, easeOutCubic(t));
      vel.current.set(0, 0, 0);
      if (t >= 1) jump.current = null;
    } else {
      // mouse/keyboard look is smoothed so it feels like the movement keys
      if (!drag.current) {
        targetYaw.current += lookVel.current;
        lookVel.current *= 0.35;
      }
      yaw.current += (targetYaw.current - yaw.current) * Math.min(1, LOOK_SMOOTHING * dt);
      const keys = s.keys;
      forward.set(-Math.sin(yaw.current), 0, -Math.cos(yaw.current));
      right.set(Math.cos(yaw.current), 0, -Math.sin(yaw.current));
      wish.set(0, 0, 0);
      if (keys.KeyW) wish.add(forward);
      if (keys.KeyS) wish.sub(forward);
      if (keys.KeyD) wish.add(right);
      if (keys.KeyA) wish.sub(right);
      if (keys.ArrowLeft) targetYaw.current += 1.7 * dt;
      if (keys.ArrowRight) targetYaw.current -= 1.7 * dt;
      const userMoving = wish.lengthSq() > 0 || keys.ArrowLeft || keys.ArrowRight;
      if (wish.lengthSq() > 0) {
        wish.normalize();
        vel.current.addScaledVector(wish, ACCEL * dt);
        lastTurn.current = now;
        lastMove.current = now;
      }

            // Guidance is a nudge only — it never pulls the camera back to a stop.
      // It stays off while the user is moving and for a while afterwards.
      let nearest: Stop | null = null;
      let best = Infinity;
      for (const stop of STOPS) {
        const d = (pos.current.x - stop.view.x) ** 2 + (pos.current.z - stop.view.z) ** 2;
        if (d < best) { best = d; nearest = stop; }
      }
      const idle = now - lastMove.current > 1800;
      if (nearest && idle && !userMoving) {
        const distance = Math.sqrt(best);
        if (distance > VIEW_DISTANCE + 1.5 && distance < GUIDE_RANGE) {
          wish.set(nearest.art.x - pos.current.x, 0, nearest.art.z - pos.current.z);
          if (wish.lengthSq() > 0) vel.current.addScaledVector(wish.normalize(), 0.35 * dt);
          const desired = Math.atan2(-(nearest.art.x - pos.current.x), -(nearest.art.z - pos.current.z));
          targetYaw.current = angleTowards(targetYaw.current, desired, Math.min(1, dt * 0.5));
        } else if (distance >= GUIDE_RANGE) {
          const idx = STOPS.indexOf(nearest);
          const next = STOPS[Math.min(STOPS.length - 1, idx + 1)];
          if (next) {
            wish.set(next.art.x - pos.current.x, 0, next.art.z - pos.current.z);
            if (wish.lengthSq() > 0) vel.current.addScaledVector(wish.normalize(), 0.3 * dt);
          }
        }
      }
      vel.current.multiplyScalar(Math.exp(-DAMPING * dt));
      const speed = vel.current.length();
      if (speed > MAX_SPEED) vel.current.multiplyScalar(MAX_SPEED / speed);
      pos.current.addScaledVector(vel.current, dt);
      resolveCollision(pos.current, vel.current);
    }

    camera.position.copy(pos.current);
    camera.rotation.set(0, yaw.current, 0, "YXZ");

    if (now - lastUi.current > 120) {
      lastUi.current = now;
      useGallery.getState().setProgress(progressNearPoint(pos.current.x, pos.current.z));
      let nearest = SPACES[0].id;
      let best = Infinity;
      for (const space of SPACES) {
        const d = (pos.current.x - space.center[0]) ** 2 + (pos.current.z - space.center[1]) ** 2;
        if (d < best) { best = d; nearest = space.id; }
      }
      if (nearest !== s.activeRoomId) useGallery.getState().setRoom(nearest);
    }
  });

  return null;
}