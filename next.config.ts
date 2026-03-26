import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/consultoria-reidi-app",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co",
      },
    ],
  },
};

export default nextConfig;
