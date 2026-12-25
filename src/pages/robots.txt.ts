import { site } from '../site'

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n${site.url ? `\nSitemap: ${new URL('/sitemap.xml', site.url).href}\n` : ''}`)
