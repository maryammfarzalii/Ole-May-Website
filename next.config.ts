import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "olefk.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "http",
        hostname: "olefk.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
