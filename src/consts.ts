// Global site data. Imported anywhere with `import { SITE_TITLE } from '../consts'`.

import info from "./data/info.json";

export const SITE_TITLE = "Yannick Kouakou — Portfolio & Writings";
export const SITE_DESCRIPTION =
  "Software Engineer & open-source contributor. Projects, writings, and a bit of everything in between.";

export const BLOG_TITLE = "writing. — Yannick Kouakou";
export const BLOG_DESCRIPTION =
  "I share interesting things I come across, and a bit of open-source along the way.";

export const AUTHOR = `${info.header.name.first} ${info.header.name.last}`;

// Fallback Open Graph image (served from /public) used by pages that have no
// image of their own. Blog posts override it with their own hero image.
export const DEFAULT_OG_IMAGE = "/og.png";
export const DEFAULT_OG_IMAGE_ALT = "Yannick Kouakou — Software Engineer";

// Open Graph images are rendered at the size social platforms expect.
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

// X/Twitter attribution shown under the card title, `@handle` form. Leave empty
// and BaseHead simply omits the tags — the card itself renders either way.
export const TWITTER_SITE: string = "";
export const TWITTER_CREATOR: string = TWITTER_SITE;
