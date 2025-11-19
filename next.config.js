/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['api.openweathermap.org', 'tile.openweathermap.org'],
  },
}

module.exports = nextConfig

