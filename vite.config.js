import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { buildPopularServices } from './src/data/popularServices.js'

const SERVICES_JSON = fileURLToPath(new URL('./src/data/services.json', import.meta.url))

/*
  `import POPULAR_SERVICES from 'virtual:popular-services'` gives the six
  landing-page rows, worked out here from services.json. A missing category
  stops the build; in dev, editing services.json reloads the rows.
*/
function popularServices() {
  const id = 'virtual:popular-services'
  const resolved = `\0${id}`
  return {
    name: 'popular-services',
    resolveId: (source) => (source === id ? resolved : undefined),
    load(source) {
      if (source !== resolved) return
      this.addWatchFile(SERVICES_JSON)
      const services = JSON.parse(fs.readFileSync(SERVICES_JSON, 'utf8'))
      return `export default ${JSON.stringify(buildPopularServices(services))}`
    },
  }
}

/*
  Link previews (WhatsApp, Instagram, Facebook…) need absolute URLs, so
  index.html writes them as %SITE_URL%/path. Set VITE_SITE_URL to the live
  origin, e.g. in .env.production: VITE_SITE_URL=https://example.com
*/
function siteUrl(url) {
  let logger
  return {
    name: 'site-url',
    configResolved(config) {
      logger = config.logger
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        if (!url && !ctx.server) {
          logger.warn(
            'VITE_SITE_URL is not set: og:image and og:url will be relative, so link previews may not show.',
          )
        }
        return {
          html: html.replaceAll('%SITE_URL%', url),
          // A canonical link only makes sense as an absolute URL.
          tags: url ? [{ tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' }] : [],
        }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const url = (env.VITE_SITE_URL ?? '').replace(/\/+$/, '')
  return {
    plugins: [react(), popularServices(), siteUrl(url)],
    // The prerender build (src/entry-server.jsx) runs in Node, which can't
    // import gsap's untyped ES module files directly, so bundle them in.
    ssr: { noExternal: ['gsap', '@gsap/react'] },
  }
})
