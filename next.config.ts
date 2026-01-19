import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Разрешаем конкретно Unsplash
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**', // Или можно разрешить вообще любые сайты (удобно для разработки)
      },
    ],
  },
};

export default nextConfig;