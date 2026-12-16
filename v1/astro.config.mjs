// @ts-check
import { defineConfig } from 'astro/config';

// A weboldal címe (kanonikus link, megosztási előnézet).
// Cloudflare Workers: https://v1.laszloemma.hu. Más címhez a SITE_URL környezeti változóval írható felül.
const site = process.env.SITE_URL || 'https://v1.laszloemma.hu';

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: 'ignore',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
