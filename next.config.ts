import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } } },
  output: "export",

  trailingSlash: true,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
