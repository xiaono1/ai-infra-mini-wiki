import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // GitHub Pages serves under /ai-infra-mini-wiki/ in production; dev uses /
  base: command === 'build' ? '/ai-infra-mini-wiki/' : '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
}));
