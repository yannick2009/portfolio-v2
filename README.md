# portfolio-v2

Personal portfolio and blog of Yannick Kouakou, built with [Astro](https://astro.build).
This is the Astro rewrite of `portfolio-v1` (SolidJS + Vite).

## Structure

```
public/                  static files served as-is
  bg-img.png             page background
  og.png                 site-wide Open Graph fallback image
  img/<slug>/*           images referenced from inside article bodies
  robots.txt
src/
  assets/
    docs/                resumes
    fonts/geist-font.ttf
    img/                 memoji, article placeholder, article covers
    img/<slug>/cover.*   article hero images (optimized by astro:assets)
  components/            BaseHead, Header, Content, BlogCTA, BlogHeader, Footer
  content/blog/*.md      the articles
  content.config.ts      blog collection schema
  data/info.json         portfolio copy (name, links, paragraphs, projects)
  layouts/
    Base.astro           <html>/<head>/<body> shell + footer
    BlogPost.astro       article layout
  pages/
    index.astro          portfolio
    blog/index.astro     article listing
    blog/[...slug].astro article page
    404.astro
    rss.xml.js
  styles/global.css
```

## Writing an article

Add a Markdown file to `src/content/blog/`:

```yaml
---
title: "My article"
description: "One or two sentences. Used for <meta name=description> and the social card."
date: 2026-08-27
authors: ["Yannick Kouakou"]
tags: ["astro", "web development"]
cover: "../../assets/img/my-article/cover.png" # hero image AND Open Graph image
coverAlt: "Alt text for the hero image"
ready: true # false = draft
sources:
  - name: "Some reference"
    url: "https://example.com"
---
```

The file name is the slug: `my-article.md` → `/blog/my-article/`.

Images used *inside* the article body go to `public/img/<slug>/` and are
referenced with an absolute path (`/img/<slug>/figure.png`). The `cover` lives
in `src/assets/` so Astro can optimize it and derive the social card from it.

### Drafts

`ready: false` keeps an article out of the listing, the RSS feed and the
sitemap, and adds `noindex, nofollow` to the page. The page itself is still
built, so a draft URL can be shared for review.

## Open Graph

Every page declares its own social card through `src/components/BaseHead.astro`:

- **Blog posts** use their hero image (`cover`), cropped to 1200×630 at build
  time via `getImage()`, plus `og:type=article`, `article:published_time`,
  `article:author` and `article:tag`.
- **The blog listing** uses the newest published article's cover.
- **Everything else** falls back to `public/og.png`.

## Development

Requires Node >= 22.12 (see `package.json` `engines`). The Nix flake provides it:

```
nix develop
just dev      # or: npm run dev
just build    # or: npm run build
just preview
```
