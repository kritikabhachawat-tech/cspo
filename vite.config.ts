import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { seoRoutes } from './build/seo-routes.ts';

// GitHub Pages PROJECT site: https://kritikabhachawat-tech.github.io/cspo/
// Every asset and route is served under /cspo/.
export default defineConfig({
  base: '/cspo/',
  plugins: [react(), seoRoutes()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
