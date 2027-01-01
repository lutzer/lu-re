import fs from "fs"
import shorthands from "./11ty_shorthands.mjs"
import filters from "./11ty_filters.mjs"

const config = {
  OUTPUT_DIR : "dist",
  INPUT_DIR : "site"
}

export default function(eleventyConfig) {

  // copy fonts
  eleventyConfig.addPassthroughCopy(config.INPUT_DIR + "/assets")

  // css partials are bundled by site/styles.11ty.js
  eleventyConfig.setUseGitIgnore(false)
  eleventyConfig.addWatchTarget(config.INPUT_DIR + "/_css/")

  // add version from package json
  const pkg = JSON.parse(fs.readFileSync("./package.json", "utf-8"))
  eleventyConfig.addGlobalData("version", pkg.version)

  shorthands(eleventyConfig, config)
  filters(eleventyConfig, config)

  return {
    dir: {
      input: config.INPUT_DIR,
      output: config.OUTPUT_DIR,
      layouts: "_layouts",
      data: "data"
    }
  }
}
