import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://alexpallottini.github.io',
  base: process.env.PORTFOLIO_BASE || '/',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
});
