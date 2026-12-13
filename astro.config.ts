import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://garima24112000.github.io",
  base: "/Portfolio",
  // GitHub Pages serves each page as a folder, so internal page links end in "/".
  trailingSlash: "always",
  integrations: [
    mdx(),
    react(),
    sitemap({ filter: (page) => !page.includes("/styleguide/") }),
  ],
  vite: { plugins: [tailwindcss()] },
});
