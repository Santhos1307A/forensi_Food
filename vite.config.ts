import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      './components': path.resolve(__dirname, 'components'),
      './views': path.resolve(__dirname, 'views'),
      './services': path.resolve(__dirname, 'services'),
      '../components': path.resolve(__dirname, 'components'),
      '../views': path.resolve(__dirname, 'views'),
      '../services': path.resolve(__dirname, 'services'),
      '../types': path.resolve(__dirname, 'src/types'),
    },
  },
});
