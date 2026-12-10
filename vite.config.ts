import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// urja14kohli.github.io is a user site, so it is served from the root.
export default defineConfig({
  plugins: [react()],
  base: '/',
  // Plain CSS, no PostCSS plugins. Set inline so a postcss config in a parent folder is never picked up.
  css: { postcss: { plugins: [] } },
})
