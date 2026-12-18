import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes a deployable site to ./out
  output: "export",
  // Emit /about/index.html so any plain web server (nginx, Apache, Caddy) works
  trailingSlash: true,
  // The default image optimizer needs a server; disable it for static hosting
  images: { unoptimized: true },
};

export default nextConfig;
