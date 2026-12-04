// Shapes for the site's content. `npx astro check` fails if a file leaves a field out.

export type Block =
	| { type: "p"; text: string }
	| { type: "list"; items: string[] }
	| { type: "outcomes"; items: { lead: string; text: string }[] };

export interface Section {
	/** Anchor id, used by the section links on the page. */
	id: string;
	heading: string;
	blocks: Block[];
}

export interface Figure {
	value: string;
	label: string;
}

export type Colour = "lilac" | "peach" | "sky" | "mint" | "butter";

/** A diagram drawn for the site (an SVG in src/visuals) or a real product screen (an image in public/images). */
export type Visual =
	| { kind: "diagram"; name: string; alt: string; caption: string }
	| {
			kind: "image";
			src: string;
			width: number;
			height: number;
			alt: string;
			/** When `source` is set, the caption runs straight into the link and the full stop is added after it. */
			caption: string;
			source?: { label: string; href: string };
	  };

export interface CaseStudy {
	slug: string;
	/** Position on the home page, starting at 1. */
	order: number;
	title: string;
	/** The title without the company, for the home-page card and the page heading. */
	shortTitle: string;
	/** The company name on its own, shown above the short title. */
	company: string;
	/** The card and page colour. */
	colour: Colour;
	/** The one-sentence result under the title. */
	result: string;
	summary: {
		company: string;
		role: string;
		timeline: string;
		team: string;
		outcome: string;
		skills: string;
	};
	card: {
		description: string;
		figures: [Figure, Figure];
	};
	/** The visual at the top of the case-study page, and on the home-page card unless `cardVisual` is set. */
	hero: Visual;
	/** A smaller diagram drawn for the home-page card, used when the hero is a large diagram. */
	cardVisual?: Visual;
	/** Further visuals, each placed at the end of the section with this id. */
	bodyVisuals: { after: string; visual: Visual }[];
	readMinutes: number;
	/** Year and month of the last change, as YYYY-MM. */
	updated: string;
	sections: Section[];
	/** The closing line about what was left out for public sharing. */
	publicNote: string;
}

export interface WorkCard {
	title: string;
	company: string;
	/** The headline result, shown large. */
	figure: Figure;
	/** A second result, shown under the first. */
	second: string;
	description: string;
}

export interface ResumeRole {
	company: string;
	location: string;
	title: string;
	dates: string;
	bullets: string[];
}

export interface Resume {
	summary: string;
	skills: { label: string; items: string }[];
	experience: ResumeRole[];
	achievements: string[];
	certifications: string[];
	education: { degree: string; school: string; year: string }[];
}
