import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (vercelHost ? 'https://' + vercelHost : undefined);

export default defineConfig({
  site,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: site ? [sitemap()] : [],
});
