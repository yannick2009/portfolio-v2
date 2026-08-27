import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Used for <meta name="description"> and the Open Graph description.
      description: z.string(),
      // Transform string to Date object
      date: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      authors: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      // The hero image. It is displayed at the top of the post *and* used as
      // the post's Open Graph image, so every article shares with its own cover.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Only articles marked `ready` show up in listings, the RSS feed and the
      // sitemap. Drafts stay reachable by direct URL but are marked noindex.
      ready: z.boolean().default(false),
      sources: z
        .array(z.object({ name: z.string(), url: z.string().url() }))
        .default([]),
    }),
});

export const collections = { blog };
