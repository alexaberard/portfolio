// Approved home-page copy. Do not reword: every line here was signed off.
import type { Figure, WorkCard } from "./types";

export const stats: Figure[] = [
	{ value: "0.8x → 2.2x", label: "Increased AI ROI, 2026" },
	{ value: "950+ hours", label: "Annual time savings across business teams" },
	{ value: "£17M+", label: "Revenue and cost savings across customer portals and data products" },
];

export const additionalWorkHeading = "Additional work";

export const additionalWork: WorkCard[] = [
	{
		title: "Complaints system rewrite",
		company: "International Paper",
		figure: { value: "40%", label: "faster complaint closure" },
		second: "10% lower defect rates",
		description: "As product owner for the rewrite of International Paper's customer complaints system, used by 6,000+ people across its mills and box plants, I owned the backlog and designed automated credit processing, with human-in-the-loop verification against production data before any credit is issued.",
	},
	{
		title: "Payment orchestration",
		company: "Payoneer",
		figure: { value: "£250K", label: "recovered for a customer" },
		second: "300+ question client survey cut to 15",
		description: "I analysed millions of transactions on Payoneer's payment orchestration platform and found recoverable failures that a generic error-code mapping had marked as final. I corrected the mapping so more failed payments were retried through another acquirer, and turned the analysis into a conversion case study for sales. I also redesigned the client survey and analysed the responses alongside years of RFP data I consolidated in BigQuery, which informed the product roadmap.",
	},
	{
		title: "R&D tax-credit evidence pipeline",
		company: "Parity",
		figure: { value: "£280K", label: "in estimated reimbursable R&D costs" },
		second: "160 hours of manual review replaced",
		description: "I owned the evidence base for Parity's German R&D tax credit and translated the law into requirements and classification rules. I chose Claude as the classifier after a blind evaluation against Gemini, with a principal engineer reviewing the labels. I built an auditable seven-stage BigQuery pipeline that classified nearly 5,000 engineering items and modelled the qualifying R&D costs per person, project, and month.",
	},
	{
		title: "First business data platform",
		company: "Parity",
		figure: { value: "70%", label: "fewer basic reporting requests" },
		second: "50 users across 5 departments",
		description: "I led Parity's first business data platform from zero to one, so five departments could self-serve reporting from one governed source of truth instead of manual spreadsheets. I defined the data model and access rules, including least-privilege access and purpose-limited views for HR and pay data, and built the integrations with Humaans, Ashby, NetSuite, Planful, and Asana on GCP. Leadership now self-serves headcount, hiring, budget, and attrition reporting, and Parity's AI agents and internal tools run on the same platform.",
	},
	{
		title: "Workforce Planning Tool",
		company: "Parity",
		figure: { value: "35", label: "managers live" },
		second: "150+ hours a year of manual planning work automated",
		description: "I launched Parity's workforce planning product to move headcount and compensation planning off fragmented spreadsheets and into one governed process for managers and HR. I designed role-based access that inherits from the HRIS reporting hierarchy, so the product scales across the organisation without onboarding overhead and compensation data stays within each manager's remit. HR now reviews every compensation proposal in one place, and leaders plan exits and backfills against headcount data that refreshes nightly.",
	},
];

export const about = {
	heading: "About me",
	paragraphs: [
		"In my first year at university, I was torn between my passion for writing and my desire for job security. Job security won out, and I switched my major to Management Information Systems. It was a hard transition at first, until I realised a coding language is still a language, and analysing data isn't so different from analysing a poem, because both involve spotting patterns and explaining what they mean.",
		"Almost 10 years later, I've got the best of both worlds. As a product owner, the writer in me sits down with people, works out what they need, and puts it into words that engineering teams can build from. The analyst in me uses the data to decide what's worth building next and to show whether it worked (and, quite often, to build it myself).",
		"I started in business intelligence at International Paper and led product ownership of its first B2B ordering portal. Since then, I've shaped the payment orchestration roadmap at Payoneer, led product definition of SES's next-generation satellite customer portal, and now own AI and data for Parity Technologies' business teams.",
		"In 2026, I spoke on a Data Decoded panel in Manchester about AI, privacy, and Web3.",
	],
} as const;

/** Identical on the site, the resume and LinkedIn. */
export const shortBio =
	"Product, AI, and data leader with almost 10 years turning business data into products that people and agents rely on. Leads product for the business teams at a blockchain infrastructure company. Owns the company-wide AI return target and founded the community of practice behind 115+ use cases saving £300K a year. Built its first business data platform and 20+ tools and automations on it. Earlier, led product ownership of two customer portals and a complaints system at SES and International Paper.";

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
