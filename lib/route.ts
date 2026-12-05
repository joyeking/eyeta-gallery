"use client";
import * as THREE from "three";
import { ROUTE_POINTS } from "@/data/rooms";
import { EYE_HEIGHT, clamp } from "./camera";

export const route = new THREE.CatmullRomCurve3(
  ROUTE_POINTS.map(([x, z]) => new THREE.Vector3(x, EYE_HEIGHT, z)),
  false,
  "catmullrom",
  0.25
);
export const routeLength = route.getLength();

export function pointAtProgress(progress: number) {
  return route.getPointAt(clamp(progress / routeLength, 0, 1));
}

export function progressNearPoint(x: number, z: number) {
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i <= 400; i++) {
    const u = i / 400;
    const p = route.getPointAt(u);
    const d = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = u;
    }
  }
  return best * routeLength;
}

export function lookAhead(progress: number, distance = 2.2) {
  const u = clamp(progress / routeLength, 0, 0.999);
  const u2 = clamp((progress + distance) / routeLength, 0, 1);
  const a = route.getPointAt(u);
  const b = route.getPointAt(u2);
  return new THREE.Vector3(b.x, EYE_HEIGHT + 0.05, b.z).lerp(a, 0);
}