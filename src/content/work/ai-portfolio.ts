// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const aiPortfolio: CaseStudy = {
	slug: "ai-portfolio",
	order: 1,
	title: "AI product portfolio for Parity's business teams",
	shortTitle: "AI product portfolio for the business teams",
	company: "Parity Technologies",
	colour: "lilac",
	headline: "Raising Parity's return on AI from 0.8x to 2.2x",
	result: "Parity's business teams had 115 AI use cases and no reliable way to tell which were worth the money. I rebuilt the portfolio around adoption and value, and the return rose from 0.8x to 2.2x between January and November 2026.",
	stats: [
		{ value: "0.8x → 2.2x", label: "AI ROI, January to November 2026" },
		{ value: "£300K", label: "a year saved by live use cases" },
		{ value: "65%", label: "of AI use now in workflows or agents" },
	],
	decision: "Rebuild around adoption and value, even though it meant shrinking a number I'd built.",
	summary: {
		company: "Parity Technologies, London",
		role: "Senior Product Owner, AI & Data",
		timeline: "January to November 2026",
		team: "Product owner (me), 2 AI community co-leads, and use-case owners in five functions",
		outcome: "Return up from 0.8x to 2.2x. The community's 115+ use cases save £300K a year",
		skills: "Portfolio strategy, success metrics, prioritisation",
	},
	card: {
		description: "I own the AI roadmap for Parity's business teams, and moved spend from personal assistants to shared team agents.",
		figures: [
			{ value: "115+", label: "use cases from the AI community I founded" },
			{ value: "£300K", label: "a year saved" },
		],
	},
	hero: { kind: "diagram", name: "portfolio-review", alt: "Process diagram of the portfolio review. I mapped each department's processes, audited 115 live use cases against the map, shared adoption data with each owner, scored each one together on value, usage, and cost to maintain, prioritised every use case, and walked the AI community through the results. Each use case was then archived, merged, revived, or scaled.", caption: "How I reviewed the portfolio with each use case's owner." },
	cardVisual: { kind: "diagram", name: "card-portfolio-review", alt: "Diagram of the portfolio review: 115 live use cases audited, almost half dormant, each scored with its owner on value, usage, and cost to maintain, then archived, merged, revived, or scaled.", caption: "" },
	bodyVisuals: [
		{ after: "what-happened", visual: { kind: "diagram", name: "roi-chart", alt: "Bar chart of return on AI spend in 2026: 0.8x in January, 1.25x mid-year, and 2.2x in November, against a break-even line at 1.0x and a target line at 3.0x.", caption: "Return on AI spend in 2026, counting only live, validated savings." } },
	],
	readMinutes: 3,
	updated: "2026-12",
	sections: [
		{
			id: "context",
			heading: "Context",
			title: "AI cost Parity more than it gave back",
			blocks: [
				{ type: "p", text: "I own the AI and data roadmap for Parity's business teams, including the key result for return on AI spend. Leadership set a target of 3.0x. In January 2026 the return was 0.8x, so AI cost more than it gave back. The portfolio had grown from whatever looked promising at the time, and the heads of each function had no reliable way to tell which AI work was worth funding." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			title: "Shrink the portfolio to grow the return",
			blocks: [
				{ type: "p", text: "Since early 2025 I'd been mapping each department's processes with its leads. That showed me where AI was worth the cost and where a rule or a script would do. When I audited the community's 115 use cases against that map, almost half were dormant or duplicated. The biggest returns came from tools that whole teams relied on, not from personal assistants." },
				{ type: "p", text: "I could keep growing the count, or rebuild the portfolio around adoption and value. I chose to rebuild, even though it meant shrinking a number I'd built and reworking use cases that colleagues cared about. Most of the dormant ones became shared skills or reusable agents, or were folded into team agents, so a team ran one agent instead of everyone running their own. The rest were retired once nobody used them. The hardest calls were agents with high usage that all came from one person, since they worked as a personal assistant rather than a team tool." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			title: "I own the strategy, the metric, and the monthly report",
			blocks: [
				{ type: "p", text: "I set the strategy and the success metric, ran the audit, and report the return to leadership every month. I founded the AI community and ran every session, and two co-leads joined later. Use-case owners in each team built and maintain most of the use cases, and Finance and engineering leads challenged and shaped how I measure value." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			title: "Prioritised with each owner and tightened the metric",
			blocks: [
				{
					type: "list",
					items: [
						"Prioritised every use case with its owner on value, usage, and cost to maintain, then merged, rebuilt, retired, or scaled each one. I walked the community through the results before anything changed.",
						"Made the success metric harder to hit. Only validated savings count, freed-up time counts at 70%, and every cost is included, from tool spend to builder time and hosting.",
						"Cut duplicate tool spend. Gemini became the default because our data already lives in Google, Claude went only to 10 power users who made a case for it, and we dropped ChatGPT and duplicate tools.",
						"Moved the roadmap from personal assistants to shared team agents, with reusable skills that any agent can draw on.",
					],
				},
			],
		},
		{
			id: "what-happened",
			heading: "What happened",
			title: "The return nearly tripled, against a 3.0x target",
			blocks: [
				{
					type: "outcomes",
					items: [
						{ lead: "Return on AI spend:", text: "0.8x in January, 2.2x in November, against a 3.0x target" },
						{ lead: "£300K a year", text: "saved by the community's live use cases" },
						{ lead: "65% of AI use", text: "by business staff now in automated workflows or agents rather than basic chat" },
						{ lead: "950+ hours a year", text: "saved by the 20+ AI and data tools, agents, and automations I've launched for the business teams" },
						{ lead: "AI governance:", text: "a policy for 250 staff, written with Legal and Security in line with the EU AI Act, that requires human oversight of every AI tool" },
					],
				},
				{ type: "p", text: "The rise came from more value from team agents and tools, and from lower spend on duplicate tools." },
			],
		},
		{
			id: "what-id-do-differently",
			heading: "What I'd do differently",
			title: "Set the measurement rules before the first use case",
			blocks: [
				{ type: "p", text: "The community logged use cases from the start, but many early entries were estimates with no recorded before and after. I'd also review dormant use cases every quarter. Next, I'm closing the gap to 3.0x with more advanced agent capabilities, and improving how we measure value ahead of 2027, when most of our vendor contracts renew." },
			],
		},
	],
	publicNote: "Described at a level fit for public sharing. Internal names, spend and pay figures, and team-level data are left out.",
};
