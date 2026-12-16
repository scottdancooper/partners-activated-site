import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Main domain confirmed by Scott 16/12/2026. Keep in step with site.url in src/data/site.ts.
export default defineConfig({
  site: 'https://www.partnersactivated.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
