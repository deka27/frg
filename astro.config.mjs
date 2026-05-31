// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// TODO: replace with the lab's real domain (used for canonical URLs, sitemap, RSS).
	site: 'https://frg.example.edu',
	integrations: [mdx(), sitemap()],
	fonts: [
		{
			// Bricolage Grotesque — characterful display face for headings + wordmark.
			provider: fontProviders.google(),
			name: 'Bricolage Grotesque',
			cssVariable: '--font-display',
			weights: [500, 600, 700, 800],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['Hanken Grotesk', 'system-ui', 'sans-serif'],
			display: 'swap',
		},
		{
			// Hanken Grotesk — neutral, highly legible body + UI text.
			provider: fontProviders.google(),
			name: 'Hanken Grotesk',
			cssVariable: '--font-body',
			weights: [400, 500, 600, 700],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
			display: 'swap',
		},
		{
			// JetBrains Mono — data labels: years, DOIs, venues, type badges, indices.
			provider: fontProviders.google(),
			name: 'JetBrains Mono',
			cssVariable: '--font-mono',
			weights: [400, 500, 600],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'monospace'],
			display: 'swap',
		},
	],
});
