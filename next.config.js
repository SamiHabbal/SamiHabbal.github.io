/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build a fully static site into /out so it can be hosted on GitHub Pages.
  output: "export",
  // GitHub Pages can't run Next's image optimizer, so serve images as-is.
  images: { unoptimized: true },
};

module.exports = nextConfig;
