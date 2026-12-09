// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Served from the domain root now that aakansha.world points at GitHub
  // Pages, so there is no `base`. public/CNAME is what keeps the custom domain
  // set on every deploy — a Pages build whose artifact has no CNAME file can
  // drop the setting and send the site back to the github.io sub-path.
  // Hand-written URLs still go through withBase in src/lib/url.ts, which
  // resolves to the same paths when there is no base.
  site: 'https://aakansha.world',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});