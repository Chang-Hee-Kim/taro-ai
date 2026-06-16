import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 로컬 네트워크(스마트폰 등) 접속 시 보안 차단 해제
  allowedDevOrigins: ['192.168.0.24', 'localhost:3000'],
};

export default nextConfig;
