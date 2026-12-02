import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.PORTFOLIO_SITE || undefined,
  base: process.env.PORTFOLIO_BASE || '/',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
});
