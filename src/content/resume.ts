// The public resume. Approved wording: it matches the CV, with the changes agreed for a public page.
// Achievements may contain Markdown links.
import { shortBio } from "./home";
import type { Resume } from "./types";

export const resume: Resume = {
	summary: shortBio,
	skills: [
		{ label: "Product", items: "Product strategy, discovery, user research, roadmaps, PRDs, success metrics, UAT, Scrum, Jira, Figma" },
		{ label: "AI", items: "Agent building, MCP, context engineering, LLM evaluation, AI governance, Claude, Gemini, Vertex AI" },
		{ label: "Data & cloud", items: "SQL, Python, BigQuery, GCP, APIs, data modelling, Looker Studio, Metabase, Power BI, Tableau" },
	],
	experience: [
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Product Owner, AI & Data",
			dates: "February 2024 – Present",
			bullets: [
				"Led discovery, build-vs-buy, and launch of an AI social-listening product now adopted by 5 teams, including Comms and Developer Experience, avoiding a £35K-a-year subscription",
				"Lifted Parity’s AI return from 0.8x to 2.2x between January and November 2026 by defining how it’s measured, reporting it monthly to the COO, and re-prioritising the portfolio",
				"Built a custom MCP server that lets AI agents act as the signed-in user and see approved HR fields only, then shipped agents on it that automate 40+ hours of work a month",
				"Identified an estimated £280K in reimbursable R&D costs by turning German tax-credit law into requirements for an LLM classification pipeline and running a blind Claude-versus-Gemini test",
				"Product Owner for 3 in-house Polkadot prototypes, aligning up to 10 stakeholder groups, and scoped a shared work identity layer so each new business product won’t need to rebuild its own HR integration",
				"Authored Parity’s AI policy for 250 staff with Legal and Security, in line with the EU AI Act, and set a tooling strategy that made Gemini the default for back-office teams and kept Claude for power users",
			],
		},
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Data Analyst",
			dates: "June 2022 – February 2024",
			bullets: [
				"Led Parity’s first business data platform from zero to one on GCP, integrating APIs for 5 business systems into 60 pipelines for 50 users and cutting basic reporting requests by 70%",
				"Delivered 3 system implementations (HRIS, ATS, FP&A) end to end, including vendor selection and training, and migrated 900 employee histories and 60,000 candidate records",
				"Secured £2M in projected 5-year savings by modelling a company-wide redesign of total compensation, including levels, salary, bonus, and long-term incentives",
			],
		},
		{
			company: "SES Satellites",
			location: "Munich, Germany",
			title: "Senior IT Business Systems Analyst",
			dates: "October 2021 – June 2022",
			bullets: [
				"Led product definition of a next-gen satellite portal supporting £7.5M in contracted revenue: all 95 user stories, UAT, and a projected 20% cut in onboarding time",
				"Designed the portal’s integration architecture as interim solution architect, defining how 11 TM Forum Open APIs would link it to back-office systems",
			],
		},
		{
			company: "Payoneer",
			location: "Munich, Germany",
			title: "Analytics Consultant",
			dates: "May 2021 – October 2021",
			bullets: [
				"Shaped the payment orchestration roadmap by cutting a 300+ question client survey to 15 and analysing the responses alongside years of historical RFP data",
				"Recovered £250K in failed payments for a customer and helped win new ones by analysing millions of transactions in BigQuery",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Technical Business Analyst",
			dates: "April 2019 – May 2021",
			bullets: [
				"Led product ownership of the company’s first B2B ordering portal, built at Amazon’s request and demoed to customers each sprint: 30 enterprise customers live and $10M in 5-year revenue forecast at launch",
				"Cut complaint closure time by 40% and defect rates by 10% as product owner of a 6,000-user system rewrite",
				"Pinpointed where to invest CRM development and which features to retire by redesigning usage analytics for 6 businesses’ sales teams",
				"Cut an 18-month backlog of 120 CRM enhancement requests to 15 in 2 months by moving every business onto one shared intake and leading weekly cross-team reviews",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Business Intelligence Developer",
			dates: "June 2017 – April 2019",
			bullets: [
				"Led the BI workstream that separated SAP BW data and access for a $1.8B divestiture in 10 weeks",
				"Cut break-fix work by 78% by replacing fragile dashboards with one configurable template",
				"Became CRM sales reporting lead within 7 months, then led the SAP BW migration and interim reporting for a newly acquired $2.2B pulp business",
			],
		},
	],
	achievements: [
		"Panellist, [Data Decoded Manchester](https://datadecoded.com/mcr/speakers/alexa-berard/); selected for Parity’s media & speaker training with Heidi Mallace (2026)",
		"Promoted within 18 months at Parity",
		"Ran 20+ sessions for Parity’s AI community of practice, helping bring 80% of back-office staff to proficiency with AI and automation tools",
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
