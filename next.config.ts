import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  allowedDevOrigins: ["172.18.0.1"],
  poweredByHeader: false,
  images: {
    deviceSizes: [480, 640, 762, 1080, 1440, 1672],
    imageSizes: [96, 160, 256, 384],
    qualities: [80, 85],
  },
  async redirects() {
    return [
      "index",
      "stays",
      "experiences",
      "dining",
      "journal",
      "gallery",
      "book",
    ].map((page) => ({
      source: "/" + page + ".html",
      destination: page === "index" ? "/" : "/" + page,
      permanent: true,
    }));
  },
};
export default nextConfig;
