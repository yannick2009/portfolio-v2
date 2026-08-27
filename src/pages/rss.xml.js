import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { BLOG_DESCRIPTION, BLOG_TITLE } from "../consts";

export async function GET(context) {
  // Drafts stay out of the feed.
  const posts = (await getCollection("blog", ({ data }) => data.ready)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  return rss({
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: `/blog/${post.id}/`,
    })),
  });
}
