// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output — deploys as-is to Cloudflare Pages (build: npm run build, output: dist).
// Canonical / Open Graph URLs use the production domain.
export default defineConfig({
  site: 'https://dmr-constructions.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
