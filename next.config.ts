import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Static export — works perfectly on Netlify free plan
  // No SSR needed for a Link in Bio page
  output: 'export',
  trailingSlash: true,

  // Image optimization disabled for static export
  images: {
    unoptimized: true,
  },

  // Performance
  compress:        true,
  poweredByHeader: false,
}

export default nextConfig
