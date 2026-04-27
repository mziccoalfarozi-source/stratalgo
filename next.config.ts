import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tambahkan baris ini buat ngizinin IP kamu:
  allowedDevOrigins: ["192.168.56.1", "localhost"],
};

export default nextConfig;