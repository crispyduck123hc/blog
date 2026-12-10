import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // lib/posts.ts reads markdown from content/posts/ with node:fs — this
  // tells Next's file tracer to ship those files with serverless bundles.
  outputFileTracingIncludes: {
    "/blog/**": ["./content/posts/**/*"],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
