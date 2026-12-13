import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** One MDX file per case study. The file name is the project id. */
const caseStudies = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/case-studies" }),
  schema: z.object({}),
});

export const collections = { "case-studies": caseStudies };
