import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The site's URL path. '/' locally; the deploy workflow sets BASE_PATH to '/<repo-name>/'
// for a project site (e.g. urja14kohli.github.io/repo/), or '/' for a <user>.github.io repo.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
  // Plain CSS, no PostCSS plugins. Set inline so a postcss config in a parent folder is never picked up.
  css: { postcss: { plugins: [] } },
})
