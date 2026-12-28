import { SITE_URL, MAX_ENQUIRY_FILE_MB, TEST_NOINDEX } from './scripts/site-url.mjs';
import { enquiryDevPlugin } from './scripts/enquiry-dev.mjs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  define: { __SITE_URL__: JSON.stringify(SITE_URL), __MAX_ENQUIRY_FILE_MB__: JSON.stringify(MAX_ENQUIRY_FILE_MB), __TEST_NOINDEX__: JSON.stringify(TEST_NOINDEX) },
  plugins: [react(), enquiryDevPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          animation: ['gsap', 'framer-motion'],
          three: ['three'],
        },
      },
    },
  },
});
