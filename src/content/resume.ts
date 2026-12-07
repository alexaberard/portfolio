// The public resume. Approved wording: it matches the CV, with the changes agreed for a public page.
// Achievements may contain Markdown links.
import { shortBio } from "./home";
import type { Resume } from "./types";

export const resume: Resume = {
	summary: shortBio,
	skills: [
		{ label: "Product", items: "Product discovery, user research, roadmapping, user stories, UAT, KPIs, Agile/Scrum, Jira, Figma" },
		{ label: "AI", items: "Agent building, MCP, LLMs, AI governance, Claude, Gemini, Vertex AI" },
		{
			label: "Data & cloud",
			items: "SQL, Python, BigQuery, GCP, data modelling, data visualisation, APIs, Looker, Metabase, Power BI, Tableau, Google Analytics",
		},
	],
	experience: [
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Product Owner, AI & Data",
			dates: "February 2024 – Present",
			bullets: [
				"Led discovery, build-vs-buy, and launch of an AI social-listening product now used by Comms, Legal, and Developer Experience teams, avoiding a £35K-a-year subscription",
				"Defined how Parity measures AI return, then re-prioritised the portfolio to lift it from 0.8x to 2.2x between January and November 2026",
				"Shipped AI agents that automate 40+ hours of work a month on a custom MCP server, limiting them to approved fields and running each request as the person who asked",
				"Identified an estimated £280K in reimbursable R&D costs by turning German tax-credit law into requirements for an AI classification pipeline and running a blind Claude-versus-Gemini test",
				"Product Owner for 3 Polkadot prototypes across 10 teams: a 250-user encrypted company handbook, an HRIS-synced work identity layer, and a decentralised publishing site",
				"Cut payroll review time by 60% and saved £20K+ with a Claude-powered payroll tool designed with Finance on NetSuite, Xero, and payroll data",
				"Authored Parity’s AI policy for 250 staff with Legal and Security, in line with the EU AI Act, and set the business teams’ AI tooling strategy",
				"Removed a response-rate bias from event ROI ratings for 47 external events by rewriting the Gemini scoring rubric",
			],
		},
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Data Analyst",
			dates: "June 2022 – February 2024",
			bullets: [
				"Led Parity’s first business data platform from zero to one on GCP, integrating APIs for 5 business systems into 60 pipelines for 50 users and cutting basic reporting requests by 70%",
				"Secured £2M in projected 5-year savings by modelling a company-wide redesign of total compensation, including levels, salary, bonus, and long-term incentives",
				"Cut pay-related offer declines 45% by designing a market-based new-hire compensation model on a 9-source salary benchmarking engine in Python, BigQuery, and Metabase",
			],
		},
		{
			company: "SES Satellites",
			location: "Munich, Germany",
			title: "Senior IT Business Systems Analyst",
			dates: "October 2021 – June 2022",
			bullets: [
				"Led product definition of a next-gen satellite portal supporting £7.5M in contracted revenue: all 95 user stories, UAT, and a projected 20% cut in onboarding time",
				"Designed the portal’s integration architecture and defined 11 TM Forum Open APIs as interim solution architect",
			],
		},
		{
			company: "Payoneer",
			location: "Munich, Germany",
			title: "Analytics Consultant",
			dates: "May 2021 – October 2021",
			bullets: [
				"Recovered £250K in failed payments for a customer and helped win new ones by analysing millions of transactions in BigQuery",
				"Shaped the payment orchestration roadmap by cutting a 300+ question client survey to 15 and analysing the responses alongside years of historical RFP data",
				"Built a market intelligence database of 100+ payment methods and providers across 150+ countries for sales pitches and automated RFP response processes",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Technical Business Analyst",
			dates: "April 2019 – May 2021",
			bullets: [
				"Led product ownership of the company’s first B2B ordering portal, built at Amazon’s request: 30 enterprise customers live and $10M in 5-year revenue forecast at launch",
				"Cut complaint closure time by 40% and defect rates by 10% as product owner of a 6,000-user system rewrite",
				"Won an IT Innovation Award for pitching and delivering the department’s first Azure Cloud project",
				"Cut an 18-month backlog of 120 CRM enhancement requests to 15 in 2 months by redesigning prioritisation across 6 businesses and leading weekly cross-team reviews",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Business Intelligence Developer",
			dates: "June 2017 – April 2019",
			bullets: [
				"Led the BI workstream that separated SAP BW data and access for a $1.8B divestiture in 10 weeks",
				"Cut break-fix work by 78% by replacing fragile dashboards with one configurable template for 6 businesses",
				"Designed and implemented the SAP BW migration and interim reporting for a newly acquired $2.2B pulp business",
			],
		},
	],
	achievements: [
		"Panellist, [Data Decoded Manchester](https://datadecoded.com/mcr/speakers/alexa-berard/); selected for Parity’s media & speaker training with Heidi Mallace (2026)",
		"Promoted within 18 months at Parity",
		"Founded Parity’s Polkadot Product Working Group, which identified 10 services with viable Polkadot alternatives and seeded 2 in-house Polkadot prototypes",
		"Promoted to CRM sales reporting lead for 6 businesses within 7 months of joining International Paper",
		"Founded a monthly CRM Innovation Council for engineers and business teams at International Paper",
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
