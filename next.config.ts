import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // this project lives inside a folder tree that has other lockfiles higher up
  turbopack: { root: process.cwd() },
  async rewrites() {
    return [{ source: "/en/projects/:slug", destination: "/en/proyectos/:slug" }];
  },
};

export default nextConfig;
