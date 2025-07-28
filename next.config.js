/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  //basePath: '/website',
  //assetPrefix: '/website/',
  //trailingSlash: true,
};
module.exports = nextConfig;