// @ts-check
import { defineConfig } from 'astro/config';

// A weboldal címe (kanonikus link, megosztási előnézet).
// Netlify Git-alapú buildnél a Netlify által adott URL környezeti változó automatikusan felülírja.
// Kézi (drag and drop) feltöltésnél ez az alapértelmezés: a Netlify oldal nevét erre kell állítani.
// Saját domainnél írd át, pl. https://laszloemma.hu
const site = process.env.SITE_URL || process.env.URL || 'https://laszlo-emma.netlify.app';

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: 'ignore',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
