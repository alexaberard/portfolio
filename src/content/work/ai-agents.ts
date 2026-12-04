// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const aiAgents: CaseStudy = {
	slug: "ai-agents",
	order: 4,
	title: "Governed AI agents for Parity's back-office teams",
	shortTitle: "Governed AI agents for back-office teams",
	company: "Parity Technologies",
	colour: "mint",
	result: "I built AI agents that work on restricted HR and company data. They automate 40+ hours of work a month, and in May 2026 one of them was the most-used agent in the company.",
	summary: {
		company: "Parity Technologies, London",
		role: "Senior Product Owner, AI & Data",
		timeline: "December 2025 to now",
		team: "Product owner (me) and an agent owner in each team (People, Talent, Events, and Operations)",
		outcome: "40+ hours of work automated a month, and the most-used agent in the company in May 2026",
		skills: "AI governance, agent design, human-in-the-loop",
	},
	card: {
		description: "I launched AI agents for Parity's confidential back-office workflows, including People Partner 1:1s and monthly governance reporting for directors. These workflows offered the largest time savings and carried the highest compliance risk, so I built governance into the data layer rather than the prompt. A custom MCP server enforces least-privilege access to approved fields and runs as the signed-in user, and every high-impact output goes through human-in-the-loop review.",
		figures: [
			{ value: "40+ hours", label: "of work automated a month" },
			{ value: "88%", label: "less 1:1 admin for People Partners" },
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
			blocks: [
				{ type: "p", text: "Parity's most manual back-office processes also handle its most confidential data: People Partner calls with every team lead, hiring committee decisions, and monthly governance updates for company directors. Our agents run in Asana's AI Teammates, but they had no governed access to org data. They couldn't see who worked in which team or who managed whom, so they either lacked context or relied on exports that quickly went out of date." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			blocks: [
				{ type: "p", text: "Most of the potential time savings came from confidential processes, and so did most of the compliance risk. I could keep agents on low-risk drafting tasks, or let them work with confidential data under strict controls." },
				{ type: "p", text: "I chose the second option and built the controls into the data layer and the workflow, so they don't depend on the prompt. Legal and Security's concern was agents reaching personal data, and we settled it together with two controls: an agent only receives the fields approved for it, and it acts as the person who asked. A named person checks what it produces, and the agent says when it doesn't know." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			blocks: [
				{ type: "p", text: "I designed and built the governed data layer, the shared skills, and most of the agents myself. I also wrote the AI policy they run under with Legal and Security, and I built four agents jointly with Talent, programme management, and Operations." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			blocks: [
				{
					type: "list",
					items: [
						"Built an MCP server on Cloud Run that sits in front of our data platform. Any agent can use it to read approved org fields, such as team, manager, location, and start date, but never pay or personal data. The server is read-only and registered in Asana as a custom app with OAuth 2.0. Every request runs as the person who triggered the agent and is logged.",
						"Built a gateway between Google Workspace and Claude. It skips files labelled restricted and sends everything else through Google's data loss prevention service, which removes sensitive values before the model sees them.",
						"Ran discovery with the People Partner who owns the team-lead calls. From that, I designed four agents: one sets up each new lead, one writes a brief the day before each call, one structures the notes afterwards, and one writes the weekly report.",
						"Used the right tool for each part of the job. Fixed steps stay as rules, stable documents are retrieved at run time (RAG), live records come through the MCP server, and repeated procedures become shared skills, like Parity's writing style. In the events pipeline, for example, rules match event names first, Gemini only sees the names the rules can't place, and code checks every match it makes.",
						"Put a person on every output that's hard to undo. People Partners review every call output, the process owner reviews every directors' update, and the hiring committee keeps every verdict.",
						"Chose the agent platform we already had wherever the work lives in Asana. It gives me less control over the model, but the People team can maintain their own agents.",
					],
				},
				{ type: "p", text: "The HR system has since released its own MCP connector. It can read pay history and update records, so it suits an HR administrator. My server is still the route for agents that any team can use, because it's read-only and only returns a short list of org fields." },
			],
		},
		{
			id: "what-happened",
			heading: "What happened",
			blocks: [
				{
					type: "outcomes",
					items: [
						{ lead: "40+ hours a month", text: "of work automated by the agents I built" },
						{ lead: "2 hours to 15 minutes a week", text: "for People Partner call prep and write-up" },
						{ lead: "Most-used agent in the company", text: "in May 2026: the call-notes agent, with 214 of 1,600+ requests" },
						{ lead: "Directors' updates:", text: "20 monthly updates from four functions and five entities now become draft documents automatically. I built it without ever seeing the board material." },
						{ lead: "Speaker roster:", text: "three agents find events each week, fill in the details, and match them to our speakers. They show which fields they inferred and leave weak matches out." },
					],
				},
				{ type: "p", text: "People Partners check every call output. I also spot-check 20% of the events analysis each month and adjust the prompts based on what I find." },
			],
		},
		{
			id: "what-id-do-differently",
			heading: "What I'd do differently",
			blocks: [
				{ type: "p", text: "I'd build the governed data layer before the first agent. My first agents read a headcount sheet that refreshed overnight, and each new agent needed its own copy until the MCP server replaced the sheets. I'd also write test cases for each agent before launch, so every prompt change gets checked against the same examples. Right now people review the output, which suits sensitive work but is slow to scale." },
			],
		},
	],
	publicNote: "Described at a level fit for public sharing, with internal names and data left out.",
};
