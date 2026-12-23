// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output — deploys as-is to Cloudflare Pages (build: npm run build, output: dist).
// When the custom domain is ready, set `site: 'https://your-domain.example'` below
// so canonical / Open Graph URLs are absolute.
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
});
