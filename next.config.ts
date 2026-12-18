import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow production previews alongside the running development server.
  distDir: process.env.NODE_ENV === "production" ? "build" : ".next",
  reactStrictMode: true,
  devIndicators: false,
  async redirects() {
    return [{ source: "/studio", destination: "/", permanent: false }];
  },
  transpilePackages: ["three"],
};

export default nextConfig;
