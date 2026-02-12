import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	serverExternalPackages: ["worker_threads"],
};

export default nextConfig;
