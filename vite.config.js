import { defineConfig } from 'vite'

// Relative asset paths make the build work both at the domain root and
// inside a GitHub Pages project repository (/<repository>/).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
