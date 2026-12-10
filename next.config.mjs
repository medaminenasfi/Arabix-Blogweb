/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: `npm run build` writes the site to ./out
  // (used as the "Publish Directory" on Render Static Sites).
  output: "export",
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    // required for static export (no image-optimisation server)
    unoptimized: true,
  },
}

export default nextConfig
