import type { NextConfig } from "next";

// `npm run export` sets STATIC_EXPORT=1 to build plain HTML/CSS/JS for shared hosting (Hostinger).
// Rewrites, image optimization and proxy.ts need a Node server, so the export swaps them for .htaccess rules.
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // this project lives inside a folder tree that has other lockfiles higher up
  turbopack: { root: process.cwd() },
  ...(isExport
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : {
        async rewrites() {
          return [{ source: "/en/projects/:slug", destination: "/en/proyectos/:slug" }];
        },
      }),
};

export default nextConfig;
