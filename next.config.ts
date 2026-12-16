import type { NextConfig } from 'next'

/**
 * Static export. Every route is pre-rendered to complete HTML at build time.
 *
 * This is not a preference — AI crawlers (GPTBot, ClaudeBot, PerplexityBot,
 * CCBot) do not execute JavaScript. A client-rendered page is literally empty
 * to them. `npm run verify:crawl` asserts this never regresses.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  /*
    Deux layouts racines, dont un sous [lang] : aucun ne peut porter la 404
    des URL inconnues. global-not-found la rend à part, avec son propre <html lang>.
  */
  experimental: { globalNotFound: true },
  /* The dev-only overlay badge; it never shipped, and it gets in the way. */
  devIndicators: false,
}

export default nextConfig
