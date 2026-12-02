// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://alexa-berard.com',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [react()],
  vite: {
    plugins: [
      tailwindcss(),
      {
        // Bundle dependencies into dist/ so the deployed package is self-contained.
        // Build only: forcing this in dev breaks CommonJS deps ("module is not defined").
        name: 'bundle-ssr-deps-on-build',
        apply: 'build',
        config: () => ({ ssr: { noExternal: true } }),
      },
    ],
  },
});
