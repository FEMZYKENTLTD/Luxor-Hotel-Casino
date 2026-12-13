import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * QA-only build (scripts/check-a11y.mjs): produces a classic (non-module)
 * single-file bundle, because jsdom cannot execute `<script type="module">`.
 * The production deployment build stays in vite.config.ts.
 */
export default defineConfig({
  base: '/Luxor-Hotel-Casino/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist-qa',
    emptyOutDir: true,
    modulePreload: false,
    cssCodeSplit: false,
    sourcemap: false,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'assets/qa.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
})
