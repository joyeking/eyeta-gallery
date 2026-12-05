"use client";
import { useMemo } from "react";
import * as THREE from "three";
import { SPACES, DOORWAYS } from "@/data/rooms";
import { generateWalls } from "@/lib/geometry";

export function FloorPlan() {
  const walls = useMemo(() => generateWalls(SPACES, DOORWAYS), []);
  const materials = useMemo(
    () =>
      new Map(
        SPACES.map((s) => [
          s.id,
          new THREE.MeshStandardMaterial({ color: s.palette.wall, roughness: 0.95, metalness: 0, side: THREE.DoubleSide }),
        ])
      ),
    []
  );
  const floorMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#2a2a2e", roughness: 1, metalness: 0 }),
    []
  );

  return (
    <group>
      {SPACES.map((space) => {
        const cx = (space.min[0] + space.max[0]) / 2;
        const cz = (space.min[1] + space.max[1]) / 2;
        const w = space.max[0] - space.min[0];
        const d = space.max[1] - space.min[1];
        return (
          <group key={space.id}>
            <mesh position={[cx, 0, cz]} rotation={[-Math.PI / 2, 0, 0]} material={floorMaterial}>
              <planeGeometry args={[w, d]} />
            </mesh>
            <mesh position={[cx, space.ceiling, cz]} rotation={[Math.PI / 2, 0, 0]} material={floorMaterial}>
              <planeGeometry args={[w, d]} />
            </mesh>
          </group>
        );
      })}
      {walls.map((seg) => (
        <mesh key={seg.id} position={[seg.x, seg.height / 2, seg.z]} material={materials.get(seg.roomId)}>
          <boxGeometry args={[seg.width, seg.height, seg.depth]} />
        </mesh>
      ))}
    </group>
  );
}