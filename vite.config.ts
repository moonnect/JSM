import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
