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

export interface CaseStudy {
	slug: string;
	/** Position on the home page, starting at 1. */
	order: number;
	title: string;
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
	/** Names of the visuals on the page, first one under the result sentence. */
	visuals: string[];
	readMinutes: number;
	/** Year and month of the last change, as YYYY-MM. */
	updated: string;
	sections: Section[];
	/** The closing line about what was left out for public sharing. */
	publicNote: string;
}

export interface WorkCard {
	group: string;
	title: string;
	metric: string;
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
