import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const remonti = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/remonti' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    brand: z.string(),
    model: z.string(),
    problem: z.string(),
    service: z.string(),
    cover: z.string(),
    gallery: z.array(z.string()).default([]),
    video: z.string().optional().nullable(),
  }),
});

export const collections = { remonti };
