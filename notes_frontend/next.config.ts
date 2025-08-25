import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export as a static site by default; backend is external API.
  output: "export",
  // Prefer static paths with trailing slash for better static hosting compatibility.
  trailingSlash: true,
  // Disable reactStrictMode to slightly speed up export/build in CI environments.
  reactStrictMode: false,
};

export default nextConfig;
