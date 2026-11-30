import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["telegram"],
  images: {
    // Tambahkan domain jika pakai gambar dari URL eksternal
    // Contoh: images.example.com
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    // Untuk gambar dari folder public/ tidak perlu konfigurasi tambahan
  },
};

export default nextConfig;
