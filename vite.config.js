import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

function siteUrl(url) {
  let logger;
  return {
    name: "site-url",
    configResolved(config) {
      logger = config.logger;
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        if (!url && !ctx.server) {
          logger.warn(
            "VITE_SITE_URL is not set: og:image and og:url will be relative, so link previews may not show.",
          );
        }
        return {
          html: html.replaceAll("%SITE_URL%", url),
          tags: url
            ? [
                {
                  tag: "link",
                  attrs: { rel: "canonical", href: `${url}/` },
                  injectTo: "head",
                },
              ]
            : [],
        };
      },
    },
  };
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const url = (env.VITE_SITE_URL ?? "").replace(/\/+$/, "");

  return {
    plugins: [react(), siteUrl(url)],
    ssr: { noExternal: ["gsap", "@gsap/react"] },

    ...(isSsrBuild && {
      build: {
        rollupOptions: {
          output: {
            entryFileNames: "entry-server.js",
          },
        },
      },
    }),
  };
});
