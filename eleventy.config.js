// Eleventy builds the site from src/ into _site/.
// Page text lives in src/_data/*.json; pursuits, client stories and blog posts
// live in src/content/. Pages CMS (.pages.yml) edits those files.

const byOrder = (a, b) => (a.data.order ?? 999) - (b.data.order ?? 999);

export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/_headers": "_headers" });

  eleventyConfig.addCollection("pursuits", (api) =>
    api.getFilteredByGlob("./src/content/pursuits/*.md")
      .filter((p) => p.data.published !== false)
      .sort(byOrder)
  );

  eleventyConfig.addCollection("stories", (api) =>
    api.getFilteredByGlob("./src/content/stories/*.md")
      .filter((p) => p.data.published !== false)
      .sort(byOrder)
  );

  // Live posts first (newest first), then posts marked "coming soon" in their order.
  eleventyConfig.addCollection("posts", (api) => {
    const all = api.getFilteredByGlob("./src/content/blog/*.md").filter((p) => p.data.published !== false);
    const live = all.filter((p) => !p.data.coming_soon)
      .sort((a, b) => (new Date(b.data.published_on || 0).getTime() || 0) - (new Date(a.data.published_on || 0).getTime() || 0));
    const soon = all.filter((p) => p.data.coming_soon).sort(byOrder);
    return [...live, ...soon];
  });

  eleventyConfig.addFilter("slugify", slugify);
  eleventyConfig.addFilter("isoDate", (d) => {
    const date = d ? new Date(d) : new Date();
    return isNaN(date) ? new Date().toISOString().slice(0, 10) : date.toISOString().slice(0, 10);
  });
  eleventyConfig.addFilter("niceDate", (d) => {
    const date = new Date(d);
    return isNaN(date) ? "" : date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  });
  eleventyConfig.addFilter("absUrl", (path, base) => {
    if (!path) return "";
    try { return new URL(path, base).href; } catch { return path; }
  });
  eleventyConfig.addFilter("without", (list, url) => (list || []).filter((p) => p.url !== url));
  eleventyConfig.addFilter("take", (list, n) => (list || []).slice(0, n));

  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());
  eleventyConfig.addGlobalData("builtOn", () => new Date().toISOString().slice(0, 10));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: false,
    templateFormats: ["njk", "md"],
  };
}
