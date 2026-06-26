import { defineCollections, defineConfig } from 'fumadocs-mdx/config';
import { z } from 'zod';

export const research = defineCollections({
  type: 'doc',
  dir: 'src/content/research',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    tags: z.array(z.string()).default([]),
    category: z.string().default('AI Engineering'),
    readingTime: z.number().optional(),
    published: z.boolean().default(true),
  }),
});

export const experiments = defineCollections({
  type: 'doc',
  dir: 'src/content/experiments',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    status: z.enum(['draft', 'running', 'completed']),
    tags: z.array(z.string()).default([]),
    experimentNumber: z.number(),
  }),
});

export const projects = defineCollections({
  type: 'doc',
  dir: 'src/content/projects',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    techStack: z.array(z.string()),
    github: z.string().optional(),
    status: z.enum(['active', 'archived', 'planned']).default('active'),
  }),
});

export const knowledge = defineCollections({
  type: 'doc',
  dir: 'src/content/knowledge',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
  }),
});

export default defineConfig({});
