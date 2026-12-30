import type { NextConfig } from "next";

const configuredApiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "http://localhost:5000";
const apiBaseUrl = /^https?:\/\//i.test(configuredApiBaseUrl)
  ? configuredApiBaseUrl
  : `http://${configuredApiBaseUrl}`;

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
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
  rewrites: async () => [
    {
      source: "/api/:path*",
      destination: `${apiBaseUrl.replace(/\/+$/, "")}/api/:path*`,
    },
  ],
};

export default nextConfig;
