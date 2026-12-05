import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static so it can be hosted on Cloudflare Pages / any static CDN.
  output: "export",
  // Serve the supplied WebP originals directly — no server-side image optimiser.
  images: { unoptimized: true },
};

export default nextConfig;