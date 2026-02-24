import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local images from /public are handled automatically
    remotePatterns: [],
  },
};

export default nextConfig;
