import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the workspace root inside this project even if a parent folder
  // has its own lockfile.
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
