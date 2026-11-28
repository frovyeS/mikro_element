import { defineConfig } from 'vite'

// Göreli yol (base './') sayesinde build, hem alan adının kökünde hem de
// GitHub Pages proje adresinde (/<depo-adi>/) çalışır.
export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
