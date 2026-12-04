// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const aiPortfolio: CaseStudy = {
	slug: "ai-portfolio",
	order: 1,
	title: "AI product portfolio for Parity's business teams",
	result: "I nearly tripled Parity's return on AI spend, from 0.8x in January 2026 to 2.2x in November, against a 3.0x target.",
	summary: {
		company: "Parity Technologies, London",
		role: "Senior Product Owner, AI & Data, and owner of the AI return key result",
		timeline: "January to November 2026",
		team: "Me, two co-leads in the AI community I founded, and cross-functional builders across Finance, Legal, People, Talent, and Operations",
		outcome: "Return up from 0.8x to 2.2x. The community's 115+ use cases save £300K a year",
		skills: "Portfolio strategy, discovery, prioritisation",
	},
	card: {
		description: "I own Parity's AI product portfolio for the business teams, including 115+ use cases from the AI community I founded. I ran process discovery with each department, prioritised the roadmap by adoption and value, and shifted investment from personal assistants to shared team agents. Leadership now allocates AI budget using the ROI model I defined.",
		figures: [
			{ value: "0.8x → 2.2x", label: "AI ROI in 2026" },
			{ value: "£300K", label: "a year in savings" },
		],
	},
	visuals: ["portfolio-review", "roi-chart"],
	readMinutes: 3,
	updated: "2026-12",
	sections: [
		{
			id: "context",
			heading: "Context",
			blocks: [
				{ type: "p", text: "Leadership wanted proof that Parity's investment in AI was paying off, so they set a target of a 3.0x return. In January 2026 the return was 0.8x, so AI cost more than it gave back. The heads of each function also had no reliable way to tell which AI work was worth funding." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			blocks: [
				{ type: "p", text: "Since early 2025 I'd been running discovery with each department and mapping its processes. That showed me where AI was worth the cost and where a simple script would do. When I audited our 115 live use cases against that map, almost half were dormant. The biggest returns came from tools that whole teams relied on, not from personal assistants." },
				{ type: "p", text: "I could keep reporting a growing count, or rebuild the portfolio around adoption and value. I chose to rebuild, even though it meant shrinking a number I'd built and archiving work that colleagues cared about." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			blocks: [
				{ type: "p", text: "I own AI and data for Parity's business teams, from the tool strategy and AI governance to the community I founded and the return key result. I defined the success metric and how it's measured, report it to leadership every month, and built many of the highest-return tools myself on the business data platform I created." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			blocks: [
				{
					type: "list",
					items: [
						"Shared each use case's adoption data with its owner, then prioritised every one on value, usage, and cost to maintain. I walked the community through the results before archiving, merging, or reviving each one.",
						"Set conservative rules for the metric, because a saved hour isn't money until someone uses it: freed-up time counts at 70%, cash savings at 100%, estimates for less, and guesses for nothing.",
						"Counted every cost of AI, including tool spend, builder time, and hosting.",
						"Measured engineering's savings for the first time, with anonymous surveys that subtract code-review time and a joint analysis with a senior engineering manager.",
						"Set the AI tooling strategy. Gemini became the default because our data already lives in Google, I took Claude from business case to rollout for 10 power users, and we dropped ChatGPT.",
						"Shifted the community from personal assistants to shared team agents through regular enablement sessions, with reusable skills that any agent can draw on.",
					],
				},
			],
		},
		{
			id: "what-happened",
			heading: "What happened",
			blocks: [
				{
					type: "outcomes",
					items: [
						{ lead: "Return on AI spend:", text: "0.8x in January, 2.2x in November, nearly three-quarters of the way to target" },
						{ lead: "£300K a year", text: "saved by the community's 115+ use cases" },
						{ lead: "950+ hours a year", text: "saved by the 20+ AI and data tools, agents, and automations I built" },
						{ lead: "80% of back-office staff", text: "proficient in AI tools, with 65% of their AI use in automated workflows or agents" },
						{ lead: "86 agents", text: "built by 18 colleagues and adopted by 37 people by mid-2026" },
						{ lead: "Build vs buy:", text: "£20K+ saved by replacing old finance tooling with a tool built with Finance, and a £35K-a-year subscription avoided by building our own social-listening product" },
						{ lead: "AI governance:", text: "a policy for 250 staff, written with Legal and Security in line with the EU AI Act, that requires human oversight of every AI tool" },
					],
				},
				{ type: "p", text: "The rise came from three places: more value from team agents and tools, lower spend on duplicate tools, and counting engineering's savings for the first time." },
			],
		},
		{
			id: "what-id-do-differently",
			heading: "What I'd do differently",
			blocks: [
				{ type: "p", text: "The community logged use cases from the start, but many early entries were guesses. I'd set the measurement rules on day one, so every saving had a recorded before and after. I'd also review dormant use cases every quarter. Next, I'm improving how we measure ahead of 2027, when most of our vendor contracts renew." },
			],
		},
	],
	publicNote: "Described at a level fit for public sharing. Internal names, spend and pay figures, and team-level data are left out.",
};
