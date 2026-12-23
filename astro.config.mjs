import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://umsem-website.vercel.app',
  output: 'static',
  integrations: [sitemap()],
  image: {
    responsiveStyles: false,
  },
});
