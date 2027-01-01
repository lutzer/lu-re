// bundles the css partials in site/_css into /assets/styles.css
const fs = require("fs")
const path = require("path")

const CSS_DIR = path.join(__dirname, "_css")
const PARTIALS = [
  "vars.css",
  "main.css",
  "index-page.css",
  "about-page.css",
  "project-page.css",
  "project-list-page.css"
]

module.exports = class {
  data() {
    return {
      permalink: "/assets/styles.css",
      eleventyExcludeFromCollections: true
    }
  }

  render() {
    return PARTIALS
      .map((file) => `/* ${file} */\n` + fs.readFileSync(path.join(CSS_DIR, file), "utf-8"))
      .join("\n")
  }
}
