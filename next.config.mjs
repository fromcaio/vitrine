import { buildSecurityHeaders } from "./security-headers.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Não anuncia a tecnologia do servidor no cabeçalho X-Powered-By.
  poweredByHeader: false,
  // O projeto não usa `next/image`: o otimizador de imagens (`/_next/image`) fica desligado e responde 404 (RNF03).
  images: { unoptimized: true },
  // Desde o Next.js 16.4, o `next dev` gera instruções para assistentes de código na raiz do
  // projeto (o `AGENTS.md` e um bloco no `CLAUDE.md`); o Vitrine não as usa.
  agentRules: false,
  // Cabeçalhos de segurança em todas as rotas (RNF03; Cap. 5 §5.12). A CSP só vale em produção
  // (`next build` e `next start`); no `next dev` o React exige 'unsafe-eval'.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: buildSecurityHeaders({ production: process.env.NODE_ENV === "production" }),
      },
    ];
  },
};

export default nextConfig;
