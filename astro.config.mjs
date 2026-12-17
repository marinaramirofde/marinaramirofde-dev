import { defineConfig } from "astro/config";
import { siteConfig } from "./site.config.mjs";

export default defineConfig({
  site: siteConfig.origin,
  base: siteConfig.base,
  trailingSlash: "ignore",
  output: "static",
  build: {
    format: "directory"
  },
  vite: {
    build: {
      assetsInlineLimit: 0
    }
  }
});
