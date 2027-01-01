import Image from "@11ty/eleventy-img"
import path from "path"
import { DateTime } from "luxon"
import _ from "lodash"
import fs from "fs"
import randomstring from "randomstring"

export default function(eleventyConfig, config) {

  // generate images
  async function imageShortcode(src, alt, sizes, divClass) {

    const imgPath = path.join(path.dirname(this.page.inputPath), src)
    sizes = _.isEmpty(sizes) ? [700, 1400, 1920, "auto"] : sizes

    let metadata = await Image(imgPath, {
      widths: sizes,
      formats: ["png","jpg"],
      urlPath: "/assets/img/",
      outputDir: config.OUTPUT_DIR + "/assets/img/",
      // keep the jpeg fallback for images with alpha channel (eleventy-img >= 6
      // would drop it and serve the much larger png only)
      formatFiltering: false,
    })

    let imageAttributes = {
      alt,
      sizes,
      loading: "lazy",
      decoding: "async"
    }

    const image = Image.generateHTML(metadata, imageAttributes)

    // aspect ratio, used by .gallery to size images without cropping
    const { width, height } = Object.values(metadata)[0][0]
    const aspectRatio = (width / height).toFixed(4)

    return divClass ? `<div class="${divClass}" style="--ar: ${aspectRatio}">${image}</div>` : image
  }

  // image shorthand
  eleventyConfig.addNunjucksAsyncShortcode("image", imageShortcode)
  eleventyConfig.addLiquidShortcode("image", imageShortcode)
  eleventyConfig.addJavaScriptFunction("image", imageShortcode)

  // copies file to asset folder
  async function copyAssetShortcode(file,folder = "") {
    const inputPath = path.join(path.dirname(this.page.inputPath), file)
    const outputDir = path.join(config.OUTPUT_DIR, "assets", folder)
    const outputFile = randomstring.generate() + "-" + file

    fs.mkdirSync(outputDir, { recursive: true });
    await fs.promises.copyFile(inputPath, path.join(outputDir, outputFile));
    return path.join("/assets", folder, outputFile)
  }

  eleventyConfig.addNunjucksAsyncShortcode("asset", copyAssetShortcode)
  eleventyConfig.addLiquidShortcode("asset", copyAssetShortcode)
  eleventyConfig.addJavaScriptFunction("asset", copyAssetShortcode)

  // format date
  eleventyConfig.addShortcode("formatDate", (date) => {
    return DateTime.fromJSDate(date).toLocaleString(DateTime.DATE_HUGE)
  });
}