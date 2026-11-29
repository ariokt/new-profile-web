/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    // Defaults plus 400, so the 200px hero photo has an exact 2x candidate.
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 400],
  },
}

module.exports = nextConfig
