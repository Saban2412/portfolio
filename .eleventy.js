module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("css/styles.css");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("downloads");
  eleventyConfig.addPassthroughCopy("js");

  return {
    dir: {
      input: ".",
      output: "dist",
      includes: "_includes",
    },
    templateFormats: ["html"],
    htmlTemplateEngine: "njk",
  };
};
