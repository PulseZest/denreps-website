import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML files in /out, for Cloudflare. No API routes or Server Actions.
  output: "export",
  // /privacy becomes /privacy/index.html, which every static host understands.
  trailingSlash: true,
  // The image optimizer needs a server. The images in /public are already small.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
