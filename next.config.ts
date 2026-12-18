
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generate a static website for Bluehost
  output: "export",
  trailingSlash: true,

  // Required for static export with Next.js 16
  cacheComponents: false,
  partialPrefetching: false,

  // Static hosting does not use Next.js image optimization
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/**",
      },
    ],
  },

  experimental: {
    agentFeedback: true,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
