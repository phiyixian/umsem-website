import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(['Workshop', 'Industry', 'Events', 'Milestone']),
      excerpt: z.string(),
      cover: image(),
      coverAlt: z.string(),
    }),
});

export const collections = { updates };
