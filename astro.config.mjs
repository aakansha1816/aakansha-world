// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // GitHub Pages serves this repo from a sub-path, not from a domain root, so
  // the build has to know about /aakansha-world or every asset URL points at
  // the wrong place. If aakansha.world is ever pointed at GitHub and set as the
  // custom domain, drop `base` and set `site` back to 'https://aakansha.world'.
  site: 'https://aakansha1816.github.io',
  base: '/aakansha-world',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});