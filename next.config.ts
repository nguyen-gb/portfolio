import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  async redirects() {
    return [{ source: "/studio", destination: "/", permanent: false }];
  },
  transpilePackages: ["three"],
};

export default nextConfig;
