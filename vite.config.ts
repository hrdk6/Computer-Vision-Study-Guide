import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const isVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  plugins: isVercel ? [react()] : [react(), viteSingleFile()],
  base: isVercel ? '/' : './',
  build: isVercel
    ? {
        target: 'esnext',
      }
    : {
        target: 'esnext',
        assetsInlineLimit: 100000000,
        cssCodeSplit: false,
      },
});
