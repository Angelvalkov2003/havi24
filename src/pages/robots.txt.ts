import type { APIRoute } from 'astro';
import { SITE_URL } from '../config';

export const GET: APIRoute = () => {
  const body = `# ХАВИ 24 ООД (Havi 24 LTD) — Google, Bing и AI търсачки могат да индексират сайта.
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /blagodarim

Sitemap: ${SITE_URL}/sitemap-index.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
