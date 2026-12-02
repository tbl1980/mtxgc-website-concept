import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const githubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: githubPages ? 'https://tbl1980.github.io' : 'https://mtxgc.com',
  base: githubPages ? '/mtxgc-website-concept' : '/',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] }
});
