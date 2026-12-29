import { defineConfig } from 'astro/config';

// For GitHub Pages, configure SITE_URL (absolute origin) and SITE_BASE (repository path).
// When using a custom domain or root-hosted site, set SITE_BASE=/.
export default defineConfig({
  site: process.env.SITE_URL || 'https://joyceyhchung.github.io',
  base: process.env.SITE_BASE || '/',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' }
});
