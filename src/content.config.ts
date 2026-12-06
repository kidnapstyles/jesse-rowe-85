import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });

/** Site settings: nav, footer, SEO defaults. One file: src/content/settings/site.json */
const settings = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/settings' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      description: z.string().max(170),
      email: z.email(),
      nav: z.array(link).min(1),
      footer: z.object({ text: z.string(), links: z.array(link).default([]) }),
      social: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      seo: z.object({
        defaultTitle: z.string(),
        defaultOgImage: image(),
        defaultOgImageAlt: z.string(),
        twitterHandle: z.string().optional(),
      }),
    }),
});

/** Standalone pages (About, Contact): Markdown with front matter */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(170),
      heading: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

/** Blog posts: Markdown with front matter */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().max(200),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        draft: z.boolean().default(false),
      })
      .refine((p) => !p.cover || !!p.coverAlt, { message: 'coverAlt is required when a cover image is set', path: ['coverAlt'] }),
});

/** Channels where the work lives (YouTube, etc.) */
const channels = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/channels' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        platform: z.enum(['YouTube', 'Vimeo', 'Other']).default('YouTube'),
        url: z.url(),
        description: z.string().max(200),
        role: z.string().optional(),
        image: image().optional(),
        imageAlt: z.string().optional(),
        order: z.number().default(0),
      })
      .refine((c) => !c.image || !!c.imageAlt, { message: 'imageAlt is required when an image is set', path: ['imageAlt'] }),
});

/** Videos: played through a click-to-load YouTube facade (no third-party code until play) */
const videos = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/videos' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        youtubeId: z.string().regex(/^[\w-]{11}$/, 'YouTube IDs are 11 characters'),
        kind: z.enum(['News', 'Podcast', 'Entertainment', 'Social']),
        description: z.string().max(220),
        duration: z.string().regex(/^\d{1,2}(:\d{2}){1,2}$/).optional(),
        date: z.coerce.date().optional(),
        poster: image().optional(),
        posterAlt: z.string().optional(),
        channel: reference('channels').optional(),
        featured: z.boolean().default(false),
        order: z.number().default(0),
      })
      .refine((v) => !v.poster || !!v.posterAlt, { message: 'posterAlt is required when a poster is set', path: ['posterAlt'] }),
});

export const collections = { settings, pages, blog, channels, videos };
