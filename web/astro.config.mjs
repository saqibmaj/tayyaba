import {defineConfig} from 'astro/config'
import preact from '@astrojs/preact'
import sitemap from '@astrojs/sitemap'

const site = process.env.PUBLIC_SITE_URL || 'https://tayyaba.ca'

export default defineConfig({
  site,
  output: 'static',
  integrations: [preact(), sitemap()],
})
