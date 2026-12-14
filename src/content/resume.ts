// The public resume. Approved wording: it matches the CV, with the changes agreed for a public page.
// Achievements may contain Markdown links.
import { shortBio } from "./home";
import type { Resume } from "./types";

export const resume: Resume = {
	summary: shortBio,
	skills: [
		{ label: "Data", items: "SQL, Python, BigQuery, GCP, dimensional modelling, entity resolution, data governance, Metabase, Looker" },
		{ label: "Integrations", items: "REST APIs, OpenAPI, Postman, webhooks, OAuth 2.0, OIDC, SCIM, MCP, Terraform, GitHub Actions" },
		{ label: "AI", items: "Agents, agentic workflows, evals, model benchmarking, prompt engineering, AI governance, Claude, Gemini" },
	],
	experience: [
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Product Owner, AI & Data",
			dates: "February 2024 – Present",
			bullets: [
				"Launched a 0-to-1 AI social-listening product that 5 teams adopted within 3 weeks, avoiding a £35K subscription",
				"Designed the identity model linking GitHub activity across 2,000 repos to point-in-time HR records, now used by engineering leadership to set reviewer coverage and project leads across 7 departments",
				"Shipped a custom MCP server giving Parity’s AI agents HR data with OAuth 2.0 user-level permissions, taking 40+ hours of manual work a month off business teams",
				"Owned the AI portfolio ROI key result, raising it from 0.8x to 2.2x in 2026 by segmenting staff by AI maturity, setting the value methodology, rationalising the tool stack, and consolidating dormant use cases into shared skills and agents",
				"Led 3 Polkadot products as Product Owner across 10 teams, taking a decentralised CMS to MVP, an encrypted company handbook into build, and an HRIS-synced work identity layer to technical design",
				"Defined an audit-ready R&D claim method from German tax law, turning 5,000 GitHub PRs and issues into hours per engineer and an estimated £280K in reimbursable costs",
			],
		},
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Data Analyst",
			dates: "June 2022 – February 2024",
			bullets: [
				"Secured £2M in projected 5-year savings by modelling a company-wide redesign of total compensation",
				"Launched Parity’s first data platform on GCP for 50 users, ranking BigQuery integrations by request volume, decisions unlocked, and sensitivity; adopted by leadership within weeks and cut basic reporting requests 70%",
				"Cut pay-related offer declines 45% with a market-based pay model on a 9-source salary benchmarking engine, tiering datasets into anchor and cross-check sources in Python, BigQuery, and Metabase",
				"Led 3 system implementations (HRIS, ATS, FP&A), choosing vendors and plans, and migrated 900 employee histories and 60,000 candidates",
			],
		},
		{
			company: "SES Satellites",
			location: "Munich, Germany",
			title: "Senior IT Business Systems Analyst",
			dates: "October 2021 – June 2022",
			bullets: [
				"Led product definition of SES’s next-gen self-service customer portal, supporting £7.5M in contracted revenue and projected to cut customer onboarding time 20%",
				"Defined sector-specific views for cruise, aviation, and government customers, including real-time service and terminal tracking, from discovery with each sector’s account managers",
				"Integrated the portal with SES’s ordering, service inventory, trouble-ticket, and alarm systems through 11 TM Forum Open APIs as interim solution architect",
				"Rewrote all 95 user stories after the original supplier was released, keeping an 8-person Scrum team on track to go live as the new satellites entered service",
			],
		},
		{
			company: "Payoneer",
			location: "Munich, Germany",
			title: "Analytics Consultant",
			dates: "May 2021 – October 2021",
			bullets: [
				"Recovered £250K for a customer by analysing millions of card transactions in SQL and fixing an error-code mapping that treated recoverable declines as final",
				"Shaped the payment orchestration roadmap by ranking client demand by product, feature, and market from a redesigned survey and years of RFP data",
				"Launched a catalogue of 100+ payment methods and providers across 150+ countries, tracking which Payoneer supported or planned, for sales and RFPs",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Technical Business Analyst",
			dates: "April 2019 – May 2021",
			bullets: [
				"Led product ownership of IP GoBox, the company’s first B2B ordering portal, built at Amazon’s request: 30 enterprise customers live and $10M in 5-year revenue forecast at launch",
				"Pinpointed where to invest CRM development and which features to retire by redesigning usage analytics for 6 businesses’ sales teams in Power BI and Google Analytics",
				"Reduced complaint closure time 40% and defect rates 10% as product owner of a complaints system rewrite for 6,000 users across mills and box plants",
				"Cut an 18-month CRM backlog 88% in 2 months by moving 6 businesses onto one shared intake and leading weekly prioritisation",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Business Intelligence Developer",
			dates: "June 2017 – April 2019",
			bullets: [
				"Co-led the BI workstream that separated SAP BW data and access for a $1.8B divestiture in 10 weeks",
				"Cut break-fix work 78% by replacing fragile dashboards with one configurable template",
			],
		},
	],
	achievements: [
		"Panellist, [Data Decoded Manchester](https://datadecoded.com/mcr/speakers/alexa-berard/); selected for Parity’s media & speaker training with Heidi Mallace (2026)",
		"Founded Parity’s AI community of practice, which brought 80% of business staff to AI proficiency, with 65% of their AI use now in automated workflows or AI agents",
		"Mentor on She Does Data’s She Mentors programme for women in data (2026–27); mentored graduate hires at International Paper",
		"Founded Parity’s Polkadot Product Working Group, which identified 10 services with viable Polkadot alternatives and seeded 2 products",
		"Won an IT Innovation Award at International Paper (2019) for pitching and delivering the department’s first Azure Cloud project",
	],
	certifications: [
		"Applied Generative AI Specialization, Purdue University (2026)",
		"Certified ScrumMaster, Scrum Alliance (2019)",
		"Polkadot Blockchain Academy PBA-X (2024)",
	],
	education: [
		{ degree: "MSc Management Information Systems", school: "University of Alabama at Birmingham", year: "2020" },
		{ degree: "BSc Management Information Systems", school: "University of Alabama", year: "2017" },
	],
};
