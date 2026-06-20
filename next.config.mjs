/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export -> publishes to GitHub Pages.
  // To move to Vercel later, remove `output` and `images.unoptimized`.
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages serves directories; trailing slashes keep links resolving.
  trailingSlash: true,
};

export default nextConfig;
