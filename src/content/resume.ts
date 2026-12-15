// The public resume. Approved wording: it matches the CV, with the changes agreed for a public page.
// Achievements may contain Markdown links.
import { shortBio } from "./home";
import type { Resume } from "./types";

export const resume: Resume = {
	summary: shortBio,
	skills: [
		{ label: "Platform", items: "REST APIs, OpenAPI, integrations, OAuth 2.0, OIDC, SCIM, MCP, GCP, Terraform, GitHub Actions" },
		{ label: "Data & AI", items: "SQL, Python, BigQuery, data modelling, entity resolution, LLMs, agents, evals, model selection" },
		{ label: "Product", items: "Roadmaps, OKRs, PRDs, TRDs, technical trade-offs, build vs buy, discovery, success metrics, 0-to-1" },
	],
	experience: [
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Product Owner, AI & Data",
			dates: "February 2024 – Present",
			bullets: [
				"Owned the AI portfolio ROI key result, raising it from 0.8x to 2.2x in 2026 by setting the value methodology, rationalising the tool stack, and consolidating dormant use cases into shared skills and agents",
				"Launched a 0-to-1 AI social-listening product in place of a £35K subscription, adopted by 5 teams within 3 weeks, and cut false positives from 15–25% to 5–10% of weekly posts",
				"Shipped an MCP server giving Parity’s AI agents least-privilege, audited access to HR data over OAuth 2.0, taking 40+ hours of manual work a month off business teams",
				"Rolled out passwordless sign-in to Parity HQ for all 250 staff through Polkadot’s on-chain identity over OIDC, replacing shared passwords with short-lived, phone-approved access",
				"Defined a work identity layer for Polkadot’s business products, fed from the HRIS over SCIM, writing the PRD and 3-phase roadmap across 10 teams so no product has to rebuild its own HR integration",
				"Led a cross-functional team of 6 across engineering, design, Comms, and project management on 3 Polkadot products, taking a Web3 CMS to MVP and an encrypted handbook into build",
				"Designed the identity model behind engineering’s review-health dashboard, giving leaders in 7 departments their first view of review delays across 8,750+ pull requests a quarter to set reviewer coverage",
				"Scoped an audit-ready R&D claim method from German tax law in 3 days, choosing Claude over Gemini in a blind test to classify 5,000 GitHub PRs and issues and sizing an estimated £280K in reimbursable costs",
				"Authored Parity’s AI governance policy with Legal and Security, in line with the EU AI Act, for all 250 staff",
			],
		},
		{
			company: "Parity Technologies",
			location: "London, UK",
			title: "Senior Data Analyst",
			dates: "June 2022 – February 2024",
			bullets: [
				"Launched Parity’s first self-service business data platform on GCP, integrating 10+ systems into BigQuery through 60 pipelines for 50 users across 5 departments and cutting basic reporting requests 70%",
				"Led 3 system implementations (HRIS, ATS, FP&A) across 4 countries, migrating 900 employee histories and 60,000 candidates and automating downstream syncs over SCIM and REST APIs",
			],
		},
		{
			company: "SES Satellites",
			location: "Munich, Germany",
			title: "Senior IT Business Systems Analyst",
			dates: "October 2021 – June 2022",
			bullets: [
				"Led an 8-person Scrum team as product owner of SES’s next-gen self-service customer portal for cruise, aviation, and government customers, supporting £7.5M in contracted revenue, with onboarding 18% faster in UAT",
				"Owned the integration architecture as interim solution architect, connecting the portal to ordering, inventory, trouble-ticket, and alarm systems through 11 TM Forum Open APIs",
				"Rebuilt the backlog after the original supplier was released, rewriting all 95 user stories with no slip to the satellite launch plan",
			],
		},
		{
			company: "Payoneer",
			location: "Munich, Germany",
			title: "Analytics Consultant",
			dates: "May 2021 – October 2021",
			bullets: [
				"Recovered £250K in failed payments by analysing millions of card transactions in SQL and remapping error codes so false declines were rerouted to other acquirers",
				"Drove payment orchestration roadmap priorities by ranking client demand by product, feature, and market, including KYC needs",
				"Designed a SQL database and Retool app to replace a legacy Access tool, cataloguing 100+ payment methods and providers across 150+ countries for sales and RFPs",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Technical Business Analyst",
			dates: "April 2019 – May 2021",
			bullets: [
				"Launched IP GoBox, the company’s first B2B ordering portal, with Amazon as pilot, and grew it to 30 enterprise customers and $10M in 5-year revenue forecast at launch",
				"Shipped the department’s first Azure cloud project, one search across all SAP CRM data on Azure Cognitive Search, after winning funding and cloud security approval, earning an IT Innovation Award",
				"Led the complaints system rewrite for 6,000 users as product owner, automating customer credits through a plant-system integration and cutting closure time 40% and defects 10%",
				"Steered CRM investment and retirement decisions for 6 businesses’ sales teams by redesigning usage analytics in Power BI and Google Analytics",
				"Unified CRM prioritisation for 6 businesses into one shared intake, clearing 88% of an 18-month backlog",
			],
		},
		{
			company: "International Paper",
			location: "Memphis, USA",
			title: "Business Intelligence Developer",
			dates: "June 2017 – April 2019",
			bullets: [
				"Co-led the 18-person BI team’s SAP BW workstream for a $1.8B divestiture, running it alone after the co-lead fell ill and finishing inside the 10-week deadline",
				"Replaced 6 fragile dashboards with one configurable template, cutting break-fix work 78%",
			],
		},
	],
	achievements: [
		"Panellist, [Data Decoded Manchester](https://datadecoded.com/mcr/speakers/alexa-berard/); selected for Parity’s media & speaker training with Heidi Mallace (2026)",
		"Product lead for Gutchek (side project), a gut-health consumer app with 30,000+ users",
		"Founded Parity’s AI & Automation Innovation Hub, leading 16 sessions and 30+ live demos in H1 2026 for the community behind 115+ use cases saving £300K a year",
		"Founded Parity’s Polkadot Product Working Group, identifying 10 services that could move to Polkadot, and won COO approval for the first 2 products",
		"Mentor on She Does Data’s She Mentors programme for women in data (2026–27); campus recruiter and mentor for International Paper’s graduate programme",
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
