import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder photography source. Replace picsum seeds with Amaury's
    // real assets (drop them in /public and point next/image at them).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig;
