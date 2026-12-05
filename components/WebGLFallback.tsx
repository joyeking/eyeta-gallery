"use client";
import Link from "next/link";

export function WebGLFallback() {
  return (
    <div className="webgl-fallback">
      <p className="eyebrow">MUSEUM OF ART IN ADDIS</p>
      <h1>EYETA</h1>
      <p>Your browser cannot display the 3D gallery. The full collection is available in the index.</p>
      <Link href="/menu" className="pill">BROWSE THE COLLECTION</Link>
    </div>
  );
}