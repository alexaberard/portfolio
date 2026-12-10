// The public resume. Approved wording: it matches the CV, with the changes agreed for a public page.
// Achievements may contain Markdown links.
import { shortBio } from "./home";
import type { Resume } from "./types";

export const resume: Resume = {
	summary: shortBio,
	skills: [
		{ label: "Product", items: "Strategy, roadmaps, OKRs, discovery, user research, prioritisation, build vs buy, success metrics, PRDs" },
		{ label: "AI", items: "LLM evaluation, agent design, MCP, AI and data governance, Claude, Gemini, Vertex AI" },
		{ label: "Data & cloud", items: "SQL, Python, BigQuery, GCP, APIs, data modelling, Metabase, Power BI, Google Analytics" },
	],
	experience: [
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Product Owner, AI & Data",
			dates: "February 2024 – Present",
			bullets: [
				"Owned the business teams’ AI and data OKRs, setting success metrics and the roadmap with department leads each half, and took return on AI tool spend from 0.8x to 2.2x between January and November 2026",
				"Led discovery, build-vs-buy, and launch of an AI social-listening product adopted by 5 teams, saving 10+ hours a week and avoiding a subscription quoted at £35K a year",
				"Shipped AI agents on a custom MCP server that take 40+ hours of manual work a month off business teams, with access controls agreed with Legal and Security",
				"Founded Parity’s AI community of practice, which brought 80% of business staff to AI proficiency, with 65% of their AI use now in automated workflows or AI agents",
				"Led 3 Polkadot products as Product Owner across 10 teams, taking a decentralised CMS to MVP, an encrypted company handbook into build, and an HRIS-synced work identity layer to technical design",
				"Scoped an LLM classifier from German R&D tax-credit law, chose its model in a blind test reviewed by a principal engineer, and sized an estimated £280K in reimbursable costs in 3 days",
				"Productised workforce planning as a self-serve app for 35 managers, replacing hand-built pay spreadsheets and automating 150+ hours a year of planning work",
				"Set the business teams’ AI tooling strategy and rolled it out to 100% of them, making Gemini the default at no extra cost and leading Claude’s business case and security review for power users",
			],
		},
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Data Analyst",
			dates: "June 2022 – February 2024",
			bullets: [
				"Secured £2M in projected 5-year savings by modelling a company-wide redesign of total compensation, including levels, salary, bonus, and long-term incentives",
				"Led Parity’s first business data platform from zero to one on GCP, giving 50 users across 5 departments self-serve reporting and cutting basic reporting requests 70%",
				"Cut pay-related offer declines 45% by designing a market-based new-hire pay model on a 9-source salary benchmarking engine built in Python, BigQuery, and Metabase",
			],
		},
		{
			company: "SES Satellites",
			location: "Munich, Germany",
			title: "Senior IT Business Systems Analyst",
			dates: "October 2021 – June 2022",
			bullets: [
				"Led product definition of SES’s next-gen satellite customer portal, supporting £7.5M in contracted revenue and projected to cut customer onboarding time 20%",
				"Rebuilt the backlog for an 8-person Scrum team after the original supplier was released, rewriting all 95 user stories and splitting blocked items so engineers never waited mid-sprint",
				"Defined how 11 TM Forum Open APIs link the portal to back-office systems as interim solution architect, with no slip to the launch-aligned plan",
			],
		},
		{
			company: "Payoneer",
			location: "Munich, Germany",
			title: "Analytics Consultant",
			dates: "May 2021 – October 2021",
			bullets: [
				"Recovered £250K for a customer by analysing millions of card transactions in SQL and correcting an error-code mapping that stopped recoverable declines being retried",
				"Shaped the payment orchestration roadmap by cutting a 300+ question client survey to 15 and analysing the responses alongside years of historical RFP data",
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
		"Led a 4-person Comms, engineering, and design team as Product Owner of Parity’s decentralised CMS",
		"Founded Parity’s Polkadot Product Working Group, which identified 10 services with viable Polkadot alternatives and seeded 2 products",
		"Mentor on She Does Data’s She Mentors programme for women in data (2026–27); mentored graduate hires at International Paper",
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
