import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 100000, // Inline sony-head.png cleanly for instant offline iPhone rendering
  },
});
