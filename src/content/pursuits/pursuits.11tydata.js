// Every pursuit gets its own page at /insights/key-pursuits/<url-name>/.
// Set "published: false" in a pursuit to hide it.
const slug = (v) => String(v || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export default {
  layout: "layouts/pursuit.njk",
  eleventyComputed: {
    permalink: (data) => (data.published === false ? false : `/insights/key-pursuits/${slug(data.slug || data.title || data.page.fileSlug)}/`),
    metaTitle: (data) => `${data.title} | Key pursuits | Adminate`,
    metaDescription: (data) => data.description || data.summary,
    metaKeywords: (data) => [data.industry, "case study", "key pursuit", "solutions consulting"].filter(Boolean).join(", "),
  },
};
