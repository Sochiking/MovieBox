import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'image.tmdb.org' }],
  },
  // This allows the browser to load the video iframes
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-src 'self' https://vidsrc.me https://vidsrc.pro https://vidsrc.cc https://vidsrc.xyz https://vidsrc.to https://embed.su https://2embed.cc;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;