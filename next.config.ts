import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep it simple for the demo: every page is rendered fresh on each request.
  cacheComponents: false,
};

export default nextConfig;
