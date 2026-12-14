import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('sitemap.xml requires the site URL in astro.config.mjs.');
  const home = new URL('/', site).href;
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${home}</loc></url>
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
