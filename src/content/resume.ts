// The public resume. Approved wording: it matches the CV, with the changes agreed for a public page.
// Achievements may contain Markdown links.
import { shortBio } from "./home";
import type { Resume } from "./types";

export const resume: Resume = {
	summary: shortBio,
	skills: [
		{ label: "Product", items: "Product strategy, roadmaps, discovery, user research, prioritisation, Agile/Scrum, success metrics, PRDs" },
		{ label: "AI", items: "LLM evaluation, agent design, MCP, context engineering, AI and data governance, Claude, Gemini, Vertex AI" },
		{ label: "Data & cloud", items: "SQL, Python, BigQuery, GCP, APIs, data modelling, Looker Studio, Metabase, Power BI, Tableau" },
	],
	experience: [
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Product Owner, AI & Data",
			dates: "February 2024 – Present",
			bullets: [
				"Defined how Parity measures AI value for the COO and re-prioritised the AI and data roadmap on ROI with department leads, nearly tripling return on AI tool spend to 2.2x between January and November 2026",
				"Led discovery, build-vs-buy, and launch of an AI social-listening product adopted by 5 teams, avoiding a subscription quoted at £35K a year",
				"Built the case for an estimated £280K in reimbursable R&D costs by turning German tax-credit law into requirements for an LLM classifier and choosing its model in a blind test reviewed by a principal engineer",
				"Rolled out AI tooling to 100% of business teams, making Gemini the default at no extra cost and leading Claude’s business case, security review, and procurement for power users",
				"Built AI agents that automate 40+ hours of work a month on a custom MCP server, running each request as the signed-in user through OAuth and exposing only fields approved with Legal and Security",
				"Founded Parity’s AI community of practice, created its use-case scope template and shared Claude skills, and helped bring 80% of business staff to AI proficiency",
				"Designed and built a self-serve workforce planning app on GCP for 35 managers, replacing hand-built pay spreadsheets and 150+ hours a year of manual planning work",
			],
		},
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Data Analyst",
			dates: "June 2022 – February 2024",
			bullets: [
				"Secured £2M in projected 5-year savings by modelling a company-wide redesign of total compensation, including levels, salary, bonus, and long-term incentives",
				"Cut pay-related offer declines 45% by designing a market-based new-hire compensation model on a 9-source salary benchmarking engine built in Python, BigQuery, and Metabase",
				"Reduced basic reporting requests 70% by building Parity’s first governed, self-service business data platform from zero to one on GCP, with 60 pipelines for 50 users across 5 departments",
			],
		},
		{
			company: "SES Satellites",
			location: "Munich, Germany",
			title: "Senior IT Business Systems Analyst",
			dates: "October 2021 – June 2022",
			bullets: [
				"Led product definition of a next-gen satellite portal that supports £7.5M in contracted revenue and is projected to cut customer onboarding time by 20%",
				"Rewrote all 95 user stories with acceptance criteria after the original supplier was released, splitting blocked items so engineers never waited mid-sprint",
				"Defined how 11 TM Forum Open APIs link the portal to back-office systems as interim solution architect, with no slip to the launch-aligned plan",
			],
		},
		{
			company: "Payoneer",
			location: "Munich, Germany",
			title: "Analytics Consultant",
			dates: "May 2021 – October 2021",
			bullets: [
				"Recovered £250K for a customer by analysing millions of card transactions and correcting an error-code mapping that stopped recoverable declines being retried",
				"Shaped the payment orchestration roadmap by cutting a 300+ question client survey to 15 and analysing the responses alongside years of historical RFP data",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Technical Business Analyst",
			dates: "April 2019 – May 2021",
			bullets: [
				"Led product ownership of the company’s first B2B ordering portal, built at Amazon’s request: 30 enterprise customers live and $10M in 5-year revenue forecast at launch",
				"Found through discovery with Amazon’s buyers and inside sales reps that most calls were stock checks or order chases, and shipped a read-only first release when order write-back overran",
				"Cut complaint closure time by 40% and defect rates by 10% as product owner of a 6,000-user system rewrite",
				"Reduced an 18-month backlog of 120 CRM enhancement requests 88% in 2 months by redesigning prioritisation across 6 businesses and leading weekly cross-team reviews",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Business Intelligence Developer",
			dates: "June 2017 – April 2019",
			bullets: [
				"Led the BI workstream that separated SAP BW data and access for a $1.8B divestiture in 10 weeks",
				"Cut break-fix work 78% by replacing fragile dashboards with one configurable template",
			],
		},
	],
	achievements: [
		"Panellist, [Data Decoded Manchester](https://datadecoded.com/mcr/speakers/alexa-berard/); selected for Parity’s media & speaker training with Heidi Mallace (2026)",
		"Promoted at Parity in under 2 years",
		"Founded Parity’s Polkadot Product Working Group, which identified 10 services with viable Polkadot alternatives and seeded 2 in-house Polkadot prototypes",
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
