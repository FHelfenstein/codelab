import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    'anaerobic-provoking-flagstick.ngrok-free.dev',
    'codelab-108nmclwh-fc-2-con-sistemas.vercel.app',
  ],
  images: {
    remotePatterns: [
      {
        hostname: 'pub-217574ab52b248b8935196c38f06ce45.r2.dev',
      },
    ],
  },
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            icon: true,
          },
        },
      ],
    });

    return config;
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

export default nextConfig;
