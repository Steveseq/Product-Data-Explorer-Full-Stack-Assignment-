/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Avoid API routes in static export
  skipTrailingSlashRedirect: true,
}

module.exports = nextConfig