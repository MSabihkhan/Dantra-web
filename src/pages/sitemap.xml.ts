import { site } from '../site'

export const GET = () => {
  const today = new Date().toISOString().slice(0, 10)
  const pages = site.url ? ['/', '/learn', '/pricing'].map((path) => `<url><loc>${new URL(path, site.url).href}</loc><lastmod>${today}</lastmod></url>`).join('') : ''
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  })
}
