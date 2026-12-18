import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

const site = process.env.PUBLIC_SITE_URL || process.env.SITE;

export default defineConfig({
  ...(site ? { site } : {}),
  output: 'server',
  adapter: vercel(),
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      sourcemap: false,
      minify: 'esbuild',
    },
  },
  devToolbar: {
    enabled: false,
  },
});
