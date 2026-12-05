"use client";
import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import type { Artwork as ArtworkType } from "@/data/rooms";
import { progressNearPoint } from "@/lib/route";
import { useGallery } from "@/lib/store";

export function Artwork({ art }: { art: ArtworkType }) {
  const texture = useTexture(art.image);
  const inspect = useGallery((s) => s.inspect);
  const setHovered = useGallery((s) => s.setHovered);
  const inspectedId = useGallery((s) => s.inspectedId);
  const setDetailOpen = useGallery((s) => s.setDetailOpen);
  const anchor = useMemo(() => progressNearPoint(art.position[0], art.position[2]), [art.position]);
  const [w, h] = art.size;

  texture.colorSpace = "srgb";
  texture.anisotropy = 4;

  return (
    <group
      position={art.position}
      rotation={[0, art.rotationY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        setHovered(art.id);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
        setHovered(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (inspectedId === art.id) setDetailOpen(true);
        else inspect(art.id, anchor, [art.position[0], art.position[1], art.position[2]]);
      }}
    >
      <mesh position={[0, 0, -0.035]}>
        <planeGeometry args={[w + 0.14, h + 0.14]} />
        <meshBasicMaterial color="#241c14" toneMapped={false} />
      </mesh>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}