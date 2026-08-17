import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base + HashRouter keeps the build portable: it works from a
// GitHub Pages project subpath, a Vercel root domain, or file:// preview.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
