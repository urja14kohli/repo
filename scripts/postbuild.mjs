// After `vite build`: give every route a real index.html so direct links return 200 on GitHub Pages.
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
const slugs = readdirSync('public/media', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
copyFileSync('dist/index.html', 'dist/404.html')
for (const s of slugs) {
  mkdirSync(`dist/projects/${s}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/projects/${s}/index.html`)
}
console.log(`postbuild: 404.html + ${slugs.length} project pages`)
