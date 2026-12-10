import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blogs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blogs' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    excerpt: z.string(),
  }),
});

// A case study describes work that was actually done, so the required fields
// are the ones that make a claim checkable: who it was for, when, and what the
// role was. `result` is deliberately optional — a project with no number
// attached to it is normal, and an empty field is better than an invented one.
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    org: z.string(),
    role: z.string(),
    period: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    result: z.string().optional(),
    link: z.string().url().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { blogs, works };
