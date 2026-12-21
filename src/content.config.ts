import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Partner marketing articles by Scott. Moved here from scottdanielcooper.io (Scott, 16/12/2026).
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    // Article-specific lead-in for the closing partner activation review CTA.
    cta: z.string().optional(),
  }),
});

export const collections = { insights };
