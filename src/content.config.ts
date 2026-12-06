import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const media = z.object({ src: z.string().min(1), alt: z.string().min(1) });
const externalLink = z.url().refine(value => /^https?:\/\//i.test(value), 'Use an HTTP(S) URL');
const projects = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\\/g, '/').replace(/\.md$/i, ''),
  }),
  schema: z.object({
    language: z.enum(['en', 'es']),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(1),
    summary: z.string().min(1),
    category: z.string().min(1),
    status: z.enum(['prototype', 'development', 'completed']),
    source: z.enum(['private', 'public', 'open']),
    technologies: z.array(z.string()).min(1),
    cover: media.optional(),
    showcase: z.object({
      src: z.string().min(1),
      poster: media.optional(),
      description: z.string().min(1),
      chapters: z.array(z.object({ time: z.string().regex(/^\d{2,}:\d{2}$/), label: z.string().min(1) })).default([]),
    }).optional(),
    gallery: z.array(media).default([]),
    links: z.object({ repository: externalLink.optional(), demo: externalLink.optional(), download: externalLink.optional(), documentation: externalLink.optional(), video: externalLink.optional() }).default({}),
    featured: z.boolean().default(false),
    order: z.number().int().default(100),
    published: z.boolean().default(false),
    example: z.boolean().default(false),
  }),
});
export const collections = { projects };
