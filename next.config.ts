import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    'preview-chat-03f07407-10a5-4708-98ca-7e5197c66fa8.space.z.ai',
    '.space.z.ai',
    '.z.ai'
  ],
};

export default nextConfig;
