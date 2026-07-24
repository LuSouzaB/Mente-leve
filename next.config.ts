import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    // O lint "de verdade" roda via `npm run lint` (que já usa este mesmo
    // eslint.config.js e passa limpo). O verificador de lint embutido do
    // `next build` ainda não suporta bem o formato flat config em algumas
    // versões do Next 15, então desligamos aqui pra não duplicar/conflitar.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
