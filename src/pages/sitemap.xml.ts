import { site } from '../site'

export const GET = () => {
  const home = site.url && `<url><loc>${new URL('/', site.url).href}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${home}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  })
}
