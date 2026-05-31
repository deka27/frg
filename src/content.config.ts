import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// NEWS — blog-style articles (Markdown/MDX). Add a file under src/content/news/.
const news = defineCollection({
	loader: glob({ base: './src/content/news', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			tags: z.array(z.string()).default([]),
		}),
});

// PUBLICATIONS — one YAML file; add/remove an entry to publish/retract a paper.
const publications = defineCollection({
	loader: file('src/data/publications.yaml'),
	schema: z.object({
		id: z.string(),
		title: z.string(),
		authors: z.array(z.string()),
		venue: z.string(),
		year: z.number().int(),
		type: z.enum(['journal', 'conference', 'preprint', 'thesis', 'workshop']),
		doi: z.string().optional(),
		url: z.string().url().optional(),
		pdf: z.string().optional(),
		featured: z.boolean().default(false),
	}),
});

// TEAM — one YAML file; `group` sections the page, `order` sorts within a group.
const team = defineCollection({
	loader: file('src/data/team.yaml'),
	schema: z.object({
		id: z.string(),
		name: z.string(),
		role: z.string(),
		group: z.enum(['pi', 'postdoc', 'phd', 'masters', 'undergrad', 'staff', 'alumni']),
		photo: z.string().optional(),
		bio: z.string().optional(),
		email: z.string().email().optional(),
		links: z
			.object({
				website: z.string().url(),
				scholar: z.string().url(),
				orcid: z.string().url(),
				github: z.string().url(),
				linkedin: z.string().url(),
			})
			.partial()
			.optional(),
		order: z.number().default(0),
	}),
});

// RESEARCH DIRECTIONS — Markdown docs (same model as news). Add a file under
// src/content/research/. Frontmatter drives the homepage card; the Markdown body becomes
// the detail page at /research/<filename>. `order` sorts the cards; `featured` highlights.
const projects = defineCollection({
	loader: glob({ base: './src/content/research', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		image: z.string().optional(),
		tags: z.array(z.string()).default([]),
		links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
		featured: z.boolean().default(false),
		order: z.number().default(0),
	}),
});

export const collections = { news, publications, team, projects };
