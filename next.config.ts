import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is known ahead of time, so the site is built as plain files in out/.
  output: "export",
  // Gives each page its own folder with an index.html, which every host serves the same way.
  trailingSlash: true,
  images: { unoptimized: true },
  // Lockfiles in folders above this one would otherwise be taken for the project root.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
