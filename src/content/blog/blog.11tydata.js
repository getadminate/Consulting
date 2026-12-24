// A post gets its own page at /insights/blogs/<url-name>/ once "coming_soon" is off.
const slug = (v) => String(v || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export default {
  layout: "layouts/post.njk",
  eleventyComputed: {
    permalink: (data) =>
      data.published === false || data.coming_soon
        ? false
        : `/insights/blogs/${slug(data.slug || data.title || data.page.fileSlug)}/`,
    metaTitle: (data) => `${data.title} | Adminate`,
    metaDescription: (data) => data.description || data.summary,
    metaKeywords: (data) => [data.topic, "solutions consulting", "bid strategy"].filter(Boolean).join(", "),
  },
};
