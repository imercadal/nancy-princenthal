import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/unspeakable-acts',
        destination: '/books/unspeakable-acts',
        permanent: true,
      },
      {
        source: '/unspeakable-acts/:path*',
        destination: '/books/unspeakable-acts/:path*',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
