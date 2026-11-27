import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve modern formats; Next.js picks the best one the browser accepts.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
