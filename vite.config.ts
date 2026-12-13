import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages project site: https://femzykentltd.github.io/Luxor-Hotel-Casino/
// Override with VITE_BASE when hosting somewhere else (e.g. "/" for a custom domain).
export default defineConfig({
  base: process.env.VITE_BASE ?? '/Luxor-Hotel-Casino/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
