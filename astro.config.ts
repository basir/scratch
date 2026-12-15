import { defineConfig } from 'astro/config'
import { syncProjectAssets } from './src/lib/projects.ts'

syncProjectAssets()

export default defineConfig({
  site: 'https://basir.github.io',
  base: '/scratch',
  trailingSlash: 'always',
})
