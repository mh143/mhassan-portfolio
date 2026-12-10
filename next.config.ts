import type { NextConfig } from "next";

// Set STATIC_EXPORT=1 to produce a fully static site in /out (any static host).
// Leave it unset on Vercel / Node hosting.
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isExport ? { output: "export", trailingSlash: true } : {}),
  images: { unoptimized: true },
};

export default nextConfig;
