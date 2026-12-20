import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import vue from "@astrojs/vue";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";

import pdf from "astro-pdf";

// https://astro.build/config
export default defineConfig({
  site: "https://seabotics.github.io",
  integrations: [
    mdx(),
    // Enable Vue for .vue component support.
    vue(),
    tailwind(),
    pdf(),
    react(),
  ],
});
