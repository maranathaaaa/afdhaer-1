import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  // Turbopack config is now a top-level property, NOT inside experimental
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
