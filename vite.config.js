import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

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
    plugins: [react(), siteUrl(url)],
    // The prerender build (src/entry-server.jsx) runs in Node, which can't
    // import gsap's untyped ES module files directly, so bundle them in.
    ssr: { noExternal: ['gsap', '@gsap/react'] },
  }
})
