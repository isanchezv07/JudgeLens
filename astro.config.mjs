import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

const site = process.env.PUBLIC_SITE_URL || process.env.SITE;

export default defineConfig({
  ...(site ? { site } : {}),
  output: 'server',
  adapter: vercel(),
  // Astro bloquea por defecto los POST cuyo Origin no coincide con Astro.site.
  // En Vercel, el host puede ser un dominio personalizado, un preview o el proxy de la
  // plataforma, así que desactivamos la comprobación global y validamos el origen
  // en el endpoint (/api/analyze) usando el host real de la petición.
  security: { checkOrigin: false },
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
