import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'identity.umd.edu' },
      { protocol: 'https', hostname: 'www.reva.edu.in' },
    ],
  },
};

export default nextConfig;
