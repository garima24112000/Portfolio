import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import type { AstroIntegration } from "astro";
import { defineConfig } from "astro/config";

/** Serves /styleguide/ in `npm run dev` only. Production builds never contain it. */
const devStyleguide: AstroIntegration = {
  name: "dev-styleguide",
  hooks: {
    "astro:config:setup": ({ command, injectRoute }) => {
      if (command === "dev") {
        injectRoute({ pattern: "/styleguide", entrypoint: "./src/dev/styleguide.astro" });
      }
    },
  },
};

export default defineConfig({
  site: "https://garima24112000.github.io",
  base: "/Portfolio",
  // GitHub Pages serves each page as a folder, so internal page links end in "/".
  trailingSlash: "always",
  integrations: [mdx(), react(), sitemap(), devStyleguide],
  vite: { plugins: [tailwindcss()] },
});
