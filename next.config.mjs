
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Generate static HTML, CSS and JavaScript
  output: 'export',

  // Generate index.html inside each route directory
  trailingSlash: true,

  // Preserve existing TypeScript configuration
  typescript: {
    ignoreBuildErrors: true,
  },

  // Disable server-side image optimization
  images: {
    unoptimized: true,
  },
}

export default nextConfig
