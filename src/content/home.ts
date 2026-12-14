// Approved home-page copy. Do not reword: every line here was signed off.
import type { Figure } from "./types";

export const stats: Figure[] = [
	{ value: "0.8x → 2.2x", label: "AI ROI, 2026" },
	{ value: "950+ hours", label: "Saved per year across business teams" },
	{ value: "£15M+", label: "In product revenue supported" },
];

export const about = {
	heading: "About me",
	paragraphs: [
		"In my first year at university, I was torn between my passion for writing and my desire for job security. Job security won out, and I switched my major to Management Information Systems. It was a hard transition at first, until I realised a coding language is still a language, and analysing data isn't so different from analysing a poem, because both involve spotting patterns and explaining what they mean.",
		"Almost 10 years later, I've got the best of both worlds. As a product owner, the writer in me sits down with people, works out what they need, and puts it into words that engineering teams can build from. The analyst in me uses the data to decide what's worth building next and to show whether it worked.",
		"I started in business intelligence at International Paper and led product ownership of its first B2B ordering portal. Since then, I've shaped the payment orchestration roadmap at Payoneer, led product definition of SES's next-generation satellite customer portal, and now own AI and data for Parity Technologies' business teams.",
		"In 2026, I spoke on a Data Decoded panel in Manchester about AI, privacy, and Web3.",
	],
} as const;

/** Identical on the site, the resume and LinkedIn. */
export const shortBio =
	"Product leader with 10 years of experience. Owns the AI and data roadmap for business teams at Parity Technologies, a blockchain infrastructure company, including 20+ tools, agents and automations saving 950+ hours a year, and leads the community behind 115+ use cases saving £300K a year. Also led product ownership of B2B customer portals supporting £15M+ in revenue, and product for Gutchek, a consumer app with 30,000+ users.";

/** Career timeline beside the About text, newest first. */
export const timeline = [
	{
		years: "2022 to now",
		company: "Parity Technologies, London",
		roles: "Senior Product Owner, AI & Data · Senior Data Analyst",
	},
	{ years: "2021 to 2022", company: "SES Satellites, Munich", roles: "Senior IT Business Systems Analyst" },
	{ years: "2021", company: "Payoneer, Munich", roles: "Analytics Consultant" },
	{
		years: "2017 to 2021",
		company: "International Paper, Memphis",
		roles: "Technical Business Analyst · Business Intelligence Developer",
	},
] as const;
