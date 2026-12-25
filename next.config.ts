import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  async rewrites() {
    return [{ source: "/noel", destination: "/noel/index.html" }];
  },
  async redirects() {
    return [{ source: "/studio", destination: "/", permanent: false }];
  },
  transpilePackages: ["three"],
};

export default nextConfig;
