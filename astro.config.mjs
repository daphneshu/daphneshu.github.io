import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://daphneshu.github.io",
  // the receipt design was previewed at /receipt before it became the home page
  redirects: { "/receipt": "/" },
});
