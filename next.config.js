/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  // The homepage is a single static file (public/home.html) so its design, calculator
  // and form stay exactly as approved. beforeFiles lets it take over from app/page.js.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/home.html' },
        { source: '/sample-report', destination: '/sample-report.html' },
        { source: '/sample-report/', destination: '/sample-report.html' },
        { source: '/leaks', destination: '/leaks.html' },
        { source: '/leaks/', destination: '/leaks.html' },
        { source: '/leaks/:slug([a-z0-9-]+)', destination: '/leaks/:slug/index.html' },
        { source: '/leaks/:slug([a-z0-9-]+)/', destination: '/leaks/:slug/index.html' },
      ],
    }
  },
}
module.exports = nextConfig
