// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://andrijamatijasevic.com',

  vite: {
    plugins: [tailwindcss()],
    build: {
      // Astro 7 / Vite 8 minify CSS with Lightning CSS; without a target it strips
      // vendor prefixes such as -webkit-backdrop-filter (used by backdrop-blur).
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4']
    }
  },

  integrations: [react(), icon()]
});