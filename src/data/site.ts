// Site-wide copy and links. Approved wording only: change it here and nowhere else.

export const site = {
	url: "https://alexa-berard.com",
	productionHost: "alexa-berard.com",
	name: "Alexa Berard",
	roleLine: "Senior Product Owner, AI & Data · London, UK",
	location: "London, UK",
	/** Shown beside the photo at the top of the home page. */
	availability: "Open to Product Manager roles in London or UK-remote",
	email: "alexa.g.berard@gmail.com",
	linkedin: "https://www.linkedin.com/in/alexafila/",
	lastUpdated: "December 2026",
	/** The same date for machines, as YYYY-MM-DD. */
	lastModified: "2026-12-04",
	description:
		"Alexa Berard is a product leader for AI and data in London, open to Product Manager roles. Case studies, results, and resume.",
} as const;

export const hero = {
	// The headline is written in three parts and shown as one line. The accent never breaks across lines.
	headlineStart: "Product leader for ",
	headlineAccent: "AI & data",
	headlineEnd: "",
	intro:
		"I own the AI and data roadmap for Parity Technologies' business teams. Previously, I led product ownership of B2B customer portals at SES and International Paper.",
} as const;

export const contact = {
	heading: "Contact",
	text: "I'm open to Product Manager roles in AI and data, in London or remote in the UK. The best way to reach me is email.",
} as const;

export interface NavLink {
	label: string;
	href: string;
}

export const nav: NavLink[] = [
	{ label: "Work", href: "/#work" },
	{ label: "Resume", href: "/resume/" },
];

// HTML pages on the live site. Add a path here when a page ships.
export const sitemapPaths: string[] = [
	"/",
	"/work/ai-portfolio/",
	"/work/b2b-ordering-portal/",
	"/work/ses-customer-portal/",
	"/work/ai-agents/",
	"/work/social-listening/",
	"/resume/",
];

/** Structured data for the home page (schema.org Person). */
export const knowsAbout = [
	"Product ownership",
	"Product management",
	"AI products",
	"AI agents",
	"AI governance",
	"LLM evaluation",
	"Data platforms",
	"Data products",
];
