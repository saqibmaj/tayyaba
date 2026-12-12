import {defineConfig} from 'astro/config'
import preact from '@astrojs/preact'
import sitemap from '@astrojs/sitemap'
import {galleryRedirects, selectedWorksPath} from './src/lib/routes.ts'

const site = process.env.PUBLIC_SITE_URL || 'https://tayyaba.ca'

/** @returns {import('astro').AstroIntegration} */
function freshCollectionRoutes() {
  let dev = false

  return {
    name: 'fresh-collection-routes',
    hooks: {
      'astro:config:setup': ({command}) => { dev = command === 'dev' },
      'astro:route:setup': ({route}) => {
        // Astro caches getStaticPaths during dev. Resolve collection slugs on demand locally.
        if (dev && route.component === 'src/pages/collections/[slug].astro') route.prerender = false
      },
    },
  }
}

export default defineConfig({
  site,
  output: 'static',
  redirects: Object.fromEntries(galleryRedirects.map((path) => [path, {destination: selectedWorksPath, status: 301}])),
  integrations: [
    preact(),
    sitemap({filter: (url) => !galleryRedirects.includes(new URL(url).pathname.replace(/\/$/, ''))}),
    freshCollectionRoutes(),
  ],
})
