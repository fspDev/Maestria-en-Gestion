// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL y BASE_PATH son opcionales. En GitHub Pages (sitio de proyecto)
// el workflow los completa solo; en Netlify o Vercel no hace falta tocarlos.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
