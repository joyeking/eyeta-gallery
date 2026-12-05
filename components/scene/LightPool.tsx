"use client";
import { useMemo } from "react";
import * as THREE from "three";
import type { Artwork } from "@/data/rooms";

function makeGlow(soft = false) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(soft ? 0.2 : 0.12, "rgba(255,255,255,.75)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const brass = new THREE.MeshStandardMaterial({ color: "#8b7658", metalness: 0.72, roughness: 0.34 });
const housing = new THREE.MeshStandardMaterial({ color: "#2c2a28", metalness: 0.55, roughness: 0.45 });
const bulbMat = new THREE.MeshBasicMaterial({ color: "#fff6dd", toneMapped: false });

export function LightPool({ art, color }: { art: Artwork; color: string }) {
  const glow = useMemo(() => makeGlow(), []);
  const wash = useMemo(() => makeGlow(true), []);
  const [x, y, z] = art.position;
  const top = y + art.size[1] / 2;
  const inward = useMemo(() => new THREE.Vector3(Math.sin(art.rotationY), 0, Math.cos(art.rotationY)), [art.rotationY]);
  const count = art.size[0] > 1.75 ? 2 : 1;
  const offsets = count === 1 ? [0] : [-art.size[0] * 0.27, art.size[0] * 0.27];
  const trackY = top + 0.58;

  return (
    <group>
      {/* continuous brass track above the frame */}
      <group position={[x + inward.x * 0.32, trackY, z + inward.z * 0.32]} rotation={[0, art.rotationY, 0]}>
        <mesh position={[0, 0, 0]} material={brass}>
          <boxGeometry args={[art.size[0] + 0.5, 0.055, 0.14]} />
        </mesh>

        {offsets.map((offset) => (
          <group key={offset} position={[offset, 0, 0]}>
            <mesh position={[0, -0.13, 0]} material={brass}>
              <cylinderGeometry args={[0.018, 0.018, 0.26, 10]} />
            </mesh>
            <mesh position={[0, -0.32, -0.03]} rotation={[0.42, 0, 0]} material={housing}>
              <cylinderGeometry args={[0.065, 0.11, 0.2, 18, 1, true]} />
            </mesh>
            <mesh position={[0, -0.41, -0.07]} material={bulbMat}>
              <sphereGeometry args={[0.05, 12, 12]} />
            </mesh>
            <sprite position={[0, -0.43, -0.08]} scale={[0.62, 0.62, 1]}>
              <spriteMaterial map={glow} color={color} transparent opacity={0.62} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
            </sprite>
          </group>
        ))}
      </group>

      {/* thin LED edge glow just above the frame */}
      <group position={[x + inward.x * 0.02, top + 0.04, z + inward.z * 0.02]} rotation={[0, art.rotationY, 0]}>
        <mesh>
          <planeGeometry args={[art.size[0] * 0.82, 0.07]} />
          <meshBasicMaterial color={color} transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
        <sprite position={[0, 0.03, -0.02]} scale={[art.size[0] * 0.95, 0.5, 1]}>
          <spriteMaterial map={wash} color={color} transparent opacity={0.16} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </sprite>
      </group>

      {/* soft wash on the wall ABOVE the frame — never across the artwork */}
      <mesh position={[x + inward.x * 0.06, top + 0.32, z + inward.z * 0.06]} rotation={[0, art.rotationY, 0]}>
        <planeGeometry args={[art.size[0] + 0.4, 0.62]} />
        <meshBasicMaterial map={wash} color={color} transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>

      {/* pool of light on the floor in front of the work */}
      <mesh position={[x + inward.x * 1.05, 0.02, z + inward.z * 1.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.4, 1.9]} />
        <meshBasicMaterial map={wash} color="#ffe8c2" transparent opacity={0.11} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}