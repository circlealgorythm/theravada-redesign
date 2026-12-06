import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://theravada.ru';
const base = process.env.PUBLIC_BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
});
