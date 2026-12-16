// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // The site's public address. Links for search engines and for sharing are built from it:
  // change it here when the site moves to its own domain.
  site: 'https://chic-maamoul-68a7c5.netlify.app',
  integrations: [sitemap()],
  // Response: start fetching the next page the moment a link is hovered or focused.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  build: {
    format: 'directory',
  },
  // Photos are cut to their frame's shape around a focus point; see src/image-service.ts.
  image: {
    service: { entrypoint: './src/image-service.ts' },
  },
});
