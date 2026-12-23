import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  envDir: '../',
  preview: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: ["eyerov-equipment-tracke.aayushsingh7.prod.page"],
  },
});
