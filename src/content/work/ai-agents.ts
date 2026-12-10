// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const aiAgents: CaseStudy = {
	slug: "ai-agents",
	order: 4,
	title: "Governed AI agents for Parity's business teams",
	shortTitle: "Governed AI agents for business teams",
	company: "Parity Technologies",
	colour: "mint",
	headline: "AI agents that work safely with Parity's confidential data",
	result: "Parity's most manual processes also handle its most confidential data. I agreed governed access with Legal and Security and launched agents that take 40+ hours of manual work off the business teams each month.",
	stats: [
		{ value: "40+ hours", label: "of manual work automated a month" },
		{ value: "No. 1", label: "most-used agent in the company, May 2026" },
		{ value: "20", label: "directors' updates drafted each month" },
	],
	decision: "Build access once, as a shared layer: approved fields only, acting as the person who asked.",
	summary: {
		company: "Parity Technologies, London",
		role: "Senior Product Owner, AI & Data",
		timeline: "December 2025 to now",
		team: "Product owner (me) and an agent owner in each team (People, Talent, Events, and Operations)",
		outcome: "40+ hours of work automated a month, and the most-used agent in the company in May 2026",
		skills: "AI governance, agent design, platform thinking",
	},
	card: {
		description: "I launched agents for People, Talent, Events, and Operations, including 1:1 prep and directors' monthly updates, with least-privilege data access and human review.",
		figures: [
			{ value: "40+ hours", label: "of manual work automated a month" },
		],
	},
	hero: { kind: "diagram", name: "agent-architecture", alt: "Container diagram of how Parity's AI agents reach company data and documents. A team member asks an agent in Asana. The agent calls a custom MCP app, which sends the request as the signed-in user to a read-only MCP server on Cloud Run. The server reads the data platform and returns only team, manager, location, and start date, never pay or personal data. Output goes to a named reviewer. Separately, a gateway between Claude and Google Workspace skips files labelled restricted and redacts sensitive values from everything else.", caption: "How agents reach company data and documents, with the product decisions marked." },
	cardVisual: { kind: "diagram", name: "card-agent-architecture", alt: "Diagram of the agent design: a team member asks an AI Teammate in Asana, which calls a read-only MCP server that runs as the signed-in user and returns team, manager, location, and start date, never pay or personal data. A named reviewer checks every output that's hard to undo.", caption: "" },
	bodyVisuals: [
		{ after: "what-i-did", visual: { kind: "diagram", name: "people-partner-journey", alt: "User journey of a People Partner's team-lead calls. Before, the People Partner set up tracking, prepared for the call, wrote up the notes, and compiled the weekly report by hand, taking 2 hours a week. Now four agents do those steps and the People Partner reviews every output, taking 15 minutes a week.", caption: "A People Partner's team-lead calls before and after the four agents." } },
	],
	readMinutes: 4,
	updated: "2026-12",
	sections: [
		{
			id: "context",
			heading: "Context",
			title: "The most manual work sits on the most sensitive data",
			blocks: [
				{ type: "p", text: "Parity's most manual business processes also handle its most confidential data, from People Partner calls with every team lead to hiring committee decisions and monthly updates for company directors. Teams were building agents in Asana's AI Teammates, but the agents had no governed access to company data. They couldn't see who worked in which team or who managed whom, so they either lacked context or relied on exports that went out of date." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			title: "Let agents use confidential data, with controls built in",
			blocks: [
				{ type: "p", text: "Most of the potential time savings came from confidential processes, and so did most of the compliance risk. I could keep agents on low-risk drafting, or let them work with confidential data under strict controls. I chose the second, and designed the controls into the data layer and the workflow so they don't depend on the prompt." },
				{ type: "p", text: "Legal and Security's concern was agents reaching personal data, and we agreed two controls together. An agent only receives the fields approved for it, and it acts as the person who asked. I also chose to build that access once, as a shared layer any team's agent can use, rather than a data feed for each agent." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			title: "I own the agent roadmap and the shared data layer",
			blocks: [
				{ type: "p", text: "I own the agent roadmap for the business teams and the shared data layer the agents use. I ran discovery with each process owner, designed the agents and their review steps, and wrote the AI policy they run under with Legal and Security. Parity assigns engineering teams to its larger business-team products, such as the three Polkadot products I own, while smaller agents and automations are built inside the business teams. I built the shared layer and most of these agents, four of them jointly with Talent, programme management, and Operations, and each agent has a named owner in its team." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			title: "Designed each agent around its process owner",
			blocks: [
				{
					type: "list",
					items: [
						"Ran discovery with the People Partner who owns the team-lead calls, and designed four agents around those calls. One sets up each new lead, one writes a brief the day before each call, one structures the notes afterwards, and one writes the weekly report.",
						"Matched each step to the simplest reliable method. Fixed steps stay as rules, stable documents are retrieved at run time, live records come through the data layer, and repeated procedures become shared skills. In the events pipeline, for example, rules match event names first, Gemini only sees the names the rules can't place, and code checks every match it makes.",
						"Put a person on every output that's hard to undo. People Partners review every call output, the process owner reviews every directors' update, and the hiring committee keeps every verdict.",
						"Chose Asana's agent platform wherever the work already lives there. It gives me less control over the model, but the People team can maintain their own agents.",
					],
				},
				{ type: "p", text: "The HR system has since released its own connector. It can read pay history and update records, so it suits an HR administrator. Our data layer is still the route for agents that any team can use, because it's read-only and only returns a short list of org fields." },
			],
		},
		{
			id: "what-happened",
			heading: "What happened",
			title: "40+ hours of manual work off the business teams each month",
			blocks: [
				{
					type: "outcomes",
					items: [
						{ lead: "40+ hours a month", text: "of manual work automated by the agents I launched, including People Partner call prep and write-up cut from 2 hours a week to 15 minutes" },
						{ lead: "214 of 1,600+ agent requests", text: "across the company in May 2026 went to the call-notes agent, more than to any other agent" },
						{ lead: "Directors' updates:", text: "20 monthly updates from four functions and five entities now arrive as drafts" },
					],
				},
				{ type: "p", text: "People Partners check every call output and use most of them as written or with light edits. One in five needs a real correction, usually to a theme or the sentiment score. For the events reporting agents, I spot-check 20% of the records each month, and 5–10% need a fix, mostly where the same event is matched across three systems. I adjust the prompts from what I find." },
			],
		},
		{
			id: "what-id-do-differently",
			heading: "What I'd do differently",
			title: "Build the shared layer before the first agent",
			blocks: [
				{ type: "p", text: "My first agents each read their own copy of a headcount sheet that refreshed overnight, until the shared layer replaced them. I'd also write test cases for each agent before launch, so every prompt change is checked against the same examples. I chose the model for Parity's R&D tax-credit classifier through a blind test, with a principal engineer reviewing the labels, and the agents deserve the same discipline. People review their output today, which suits sensitive work but is slow to scale." },
			],
		},
		{
			id: "how-its-built",
			heading: "How it's built",
			title: "A read-only MCP server and a filtering gateway",
			blocks: [
				{
					type: "list",
					items: [
						"The shared data layer is a read-only MCP server in front of our data platform, registered in Asana as a custom app. It returns approved org fields such as team, manager, location, and start date, never pay or personal data, and every request runs as the person who triggered the agent and is logged.",
						"A gateway between Google Workspace and Claude skips files labelled restricted and removes sensitive values from everything else before the model sees them.",
					],
				},
			],
		},
	],
	publicNote: "Described at a level fit for public sharing, with internal names and data left out.",
};
