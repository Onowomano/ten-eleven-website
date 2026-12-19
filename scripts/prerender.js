/*
  Last step of `npm run build`. Takes the client build (dist/) and the server
  build of src/entry-server.jsx (dist-ssr/), renders the page into
  dist/index.html and adds the salon's schema.org data, then removes
  dist-ssr. In the browser, main.jsx hydrates this HTML instead of drawing
  the page from nothing.
*/
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const root = path.resolve(import.meta.dirname, "..");
const htmlPath = path.join(root, "dist/index.html");
const ssrDir = path.join(root, "dist-ssr");

const env = loadEnv("production", root, "VITE_");
const siteUrl = (env.VITE_SITE_URL ?? "").replace(/\/+$/, "");

const { render, structuredData } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const ROOT_TAG = '<div id="root"></div>';
let html = fs.readFileSync(htmlPath, "utf8");
if (!html.includes(ROOT_TAG))
  throw new Error(`prerender: ${ROOT_TAG} not found in dist/index.html`);

// `<` is escaped so nothing in the data can close the script tag early.
const jsonLd = JSON.stringify(structuredData(siteUrl)).replace(/</g, "\\u003c");

html = html
  .replace(ROOT_TAG, `<div id="root">${render()}</div>`)
  .replace(
    "</head>",
    `  <script type="application/ld+json">${jsonLd}</script>\n  </head>`,
  );

fs.writeFileSync(htmlPath, html);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(
  `prerender: wrote ${path.relative(root, htmlPath)} (${(html.length / 1024).toFixed(1)} kB)`,
);
