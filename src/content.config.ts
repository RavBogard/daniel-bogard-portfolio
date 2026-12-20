import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One markdown file per project in src/content/projects/.
// To add a project: copy any file there, change the front matter, write a paragraph or two.
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      area: z.enum(["prayer", "torah", "music", "care", "teaching", "civic"]),
      tagline: z.string(),
      // Plain statement of where the project stands: "In weekly use", "Public beta", "Pilot" ...
      status: z.string(),
      year: z.string(),
      url: z.string().url().optional(),
      urlLabel: z.string().optional(),
      repo: z.string().url().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(50),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageCaption: z.string().optional(),
      facts: z.array(z.object({ k: z.string(), v: z.string() })).default([]),
    }),
});

export const collections = { projects };
