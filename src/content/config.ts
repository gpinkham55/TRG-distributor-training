import { defineCollection, z } from 'astro:content';

const modules = defineCollection({
  type: 'content',
  schema: z.object({
    number: z.number(),
    title: z.string(),
    week: z.number(),
    minutes: z.number(),
    signoff: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('draft'),
    summary: z.string(),
    // Content governance: every module is reviewed on a cycle by its owner role.
    version: z.string().default('1.0'),
    last_reviewed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    owner: z.string().default('Training Administrator'),
    review_cycle_months: z.number().default(12),
  }),
});

export const collections = { modules };
