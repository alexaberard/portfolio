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
		group: "Products at scale",
		title: "Next-generation satellite customer portal at SES",
		metric: "£7.5M in contracted revenue supported · 20% faster onboarding projected",
		description: "As acting product owner, I led product definition of the self-service customer portal behind O3b mPOWER, SES's next-generation satellite system. I rewrote all 95 user stories with acceptance criteria after the original supplier was released, ran backlog refinement across conflicting stakeholder requirements, and led user acceptance testing. I also defined the integration architecture across 11 TM Forum Open APIs as interim solution architect.",
	},
	{
		group: "Products at scale",
		title: "Complaints system rewrite at International Paper",
		metric: "40% faster complaint closure · 10% lower defect rates",
		description: "I stepped into the product owner role for the rewrite of International Paper's customer complaints system, used by 6,000+ people across its mills and box plants. I owned the backlog and designed automated credit processing, with human-in-the-loop verification against production data before any credit is issued.",
	},
	{
		group: "Products at scale",
		title: "Payment orchestration at Payoneer",
		metric: "£250K recovered for a customer",
		description: "I analysed millions of transactions on Payoneer's payment orchestration platform and found recoverable failures that a generic error-code mapping had marked as final. I corrected the mapping so more failed payments were retried through another acquirer, and turned the analysis into a conversion case study for sales. I also made smart routing and local payment methods roadmap priorities by redesigning the client survey and analysing the responses alongside years of RFP data I consolidated in BigQuery.",
	},
	{
		group: "AI in production",
		title: "R&D tax-credit evidence pipeline at Parity",
		metric: "£280K in estimated reimbursable R&D costs · 160 hours of manual review replaced",
		description: "I owned the evidence base for Parity's German R&D tax credit and translated the law into requirements and classification rules. I chose Claude as the classifier after a blind evaluation against Gemini, with a principal engineer reviewing the labels. I built an auditable seven-stage BigQuery pipeline that classified nearly 5,000 engineering items and modelled the qualifying R&D costs per person, project, and month.",
	},
	{
		group: "AI in production",
		title: "Events ROI pipeline at Parity",
		metric: "Under a minute to analyse each attendee report, down from 30 minutes by hand",
		description: "I designed Parity's events ROI framework, so every external event has a business case, visible spend, and recorded outcomes. I replaced three separate post-event requests with one form, joined the responses to actual spend and attendance data, and used Gemini to assess outcomes against cost. The Events team and Operations leadership now compare ROI across 47 external events in one dashboard.",
	},
	{
		group: "Self-serve data",
		title: "First business data platform at Parity",
		metric: "70% fewer basic reporting requests · 50 users across 5 departments",
		description: "I led Parity's first business data platform from zero to one, so five departments could self-serve reporting from one governed source of truth instead of manual spreadsheets. I defined the data model and access rules, including least-privilege access and purpose-limited views for HR and pay data, and built the integrations with Humaans, Ashby, NetSuite, Planful, and Asana on GCP. Leadership now self-serves headcount, hiring, budget, and attrition reporting, and Parity's AI agents and internal tools run on the same platform.",
	},
	{
		group: "Self-serve data",
		title: "Workforce Planning Tool at Parity",
		metric: "35 managers live · 150+ hours a year of manual planning work automated",
		description: "I launched Parity's workforce planning product to move headcount and compensation planning off fragmented spreadsheets and into one governed process for managers and HR. I designed role-based access that inherits from the HRIS reporting hierarchy, so the product scales across the organisation without onboarding overhead and compensation data stays within each manager's remit. HR now reviews every compensation proposal in one place, and leaders plan exits and backfills against headcount data that refreshes nightly.",
	},
	{
		group: "Build or buy",
		title: "Polkadot publishing prototype at Parity",
		metric: "In development · targeting zero engineering requests for website changes",
		description: "I'm product owner for an in-house prototype that moves Parity's website onto Polkadot infrastructure, so the company's own site runs on the technology it builds. I first scoped a fully on-chain CMS, but my build-vs-buy analysis showed it would keep Comms dependent on engineering, and that a site served only on Polkadot would be invisible to search engines and LLMs. I re-scoped to a bought CMS for Comms and a reusable publishing layer that will host the site on Polkadot while keeping parity.io as its public address, so search engines and LLMs can still find it.",
	},
];

export const about = {
	heading: "About me",
	paragraphs: [
		"In my first year at university, I was torn between my passion for writing and my desire for job security. Job security won out, and I switched my major to Management Information Systems. It was a hard transition at first, until I realised a coding language is still a language, and analysing data isn't so different from analysing a poem, because both involve spotting patterns and explaining what they mean.",
		"Almost 10 years later, I've got the best of both worlds. As a product owner, the writer in me sits down with people, works out what they need, and puts it into words that engineering teams can build from. The analyst in me uses the data to decide what's worth building next and to show whether it worked (and, quite often, to build it myself).",
		"I started in business intelligence at International Paper and stepped into product ownership of its first B2B ordering portal. Since then, I've shaped the payment orchestration roadmap at Payoneer, led product definition of SES's next-generation satellite customer portal, and now own AI and data for Parity Technologies' business teams.",
		"In 2026, I spoke on a Data Decoded panel in Manchester about AI, privacy, and Web3.",
	],
} as const;

/** Identical on the site, the resume and LinkedIn. */
export const shortBio =
	"Product, AI, and data leader with almost 10 years turning business data into products that people and AI agents rely on. Leads AI for the business teams at a blockchain infrastructure company and owns company-wide AI ROI and a 115+ use-case portfolio saving £300K a year. Built its first business data platform and 20+ AI and data tools, agents, and automations on it.";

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
