// @ts-check

import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

const BLOG_DIR = fileURLToPath(new URL("./src/content/blog", import.meta.url));
const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---/;

// Articles that are not `ready` are drafts: they stay reachable by direct URL
// but are kept out of the sitemap (BaseHead also marks them noindex).
function draftPaths() {
  return new Set(
    readdirSync(BLOG_DIR)
      .filter((file) => /\.mdx?$/.test(file))
      .filter((file) => {
        const match = readFileSync(resolve(BLOG_DIR, file), "utf8").match(
          FRONTMATTER_RE,
        );
        return !match || !/^ready:\s*true\s*$/m.test(match[1]);
      })
      .map((file) => `/blog/${file.replace(/\.mdx?$/, "")}/`),
  );
}

// https://astro.build/config
export default defineConfig({
  site: "https://yannickkouakou.com",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !draftPaths().has(new URL(page).pathname),
    }),
  ],
  markdown: {
    shikiConfig: {
      // Matches the highlight.js "github-dark" theme used by the v1 site.
      theme: "github-dark",
      wrap: false,
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      fallbacks: ["monospace"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/geist-font.ttf"],
            weight: 100,
            style: "normal",
            display: "swap",
          },
          {
            src: ["./src/assets/fonts/geist-font.ttf"],
            weight: 300,
            style: "normal",
            display: "swap",
          },
          {
            src: ["./src/assets/fonts/geist-font.ttf"],
            weight: 500,
            style: "normal",
            display: "swap",
          },
          {
            src: ["./src/assets/fonts/geist-font.ttf"],
            weight: 700,
            style: "normal",
            display: "swap",
          },
        ],
      },
    },
  ],
});
