import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL } from './src/config.ts';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  integrations: [sitemap({
    filter: (p) => !p.includes('/admin') && !p.includes('/blagodarim') && !p.endsWith('/robots.txt') && !p.endsWith('/llms.txt'),
  })],
  vite: { plugins: [tailwindcss()] },
});
