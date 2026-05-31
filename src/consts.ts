// Global site data. Import anywhere via `import { ... } from '../consts'`.
// Much of this is placeholder content for the Ferradal Research Group — edit freely.

export const SITE_TITLE = 'FRG — Ferradal Research Group';
export const SITE_DESCRIPTION =
	'The Ferradal Research Group at Indiana University studies the developing human brain through advanced neuroimaging.';

// Lab-wide metadata surfaced in the hero, contact section, and footer.
// Leave a social value as '' to hide that link.
export const SITE = {
	name: 'Ferradal Research Group',
	shortName: 'FRG',
	// Placeholder tagline — edit to match the lab's focus.
	tagline: 'Imaging the developing human brain.',
	institution: 'Indiana University',
	email: 'silferra@iu.edu',
	location: 'Indiana University · Bloomington, IN',
	social: {
		scholar: '',
		github: '',
		linkedin: '',
		bluesky: '',
		twitter: '',
	},
} as const;
