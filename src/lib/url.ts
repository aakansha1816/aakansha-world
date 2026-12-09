/**
 * The site is served from a sub-path on GitHub Pages
 * (aakansha1816.github.io/aakansha-world/), so every root-relative URL written
 * by hand has to carry that prefix. Astro rewrites the links it generates
 * itself, but not strings in `href`, `src` or markup attributes — those 404
 * silently, which is how the whole stylesheet went missing on the live site.
 *
 * Route everything hand-written through this.
 */
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

export const withBase = (path: string) => `${base}/${path.replace(/^\/+/, '')}`;
