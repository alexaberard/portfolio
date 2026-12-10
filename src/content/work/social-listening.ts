// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const socialListening: CaseStudy = {
	slug: "social-listening",
	order: 5,
	title: "AI social-listening product at Parity",
	shortTitle: "AI social-listening product",
	company: "Parity Technologies",
	colour: "butter",
	headline: "A social-listening product five teams use every morning",
	result: "Comms had a quote for a commercial tool at £35K a year. I tested demand first with a small AI product for two people, and grew it only as teams asked for more.",
	stats: [
		{ value: "£35K", label: "a year avoided" },
		{ value: "5 teams", label: "use it every morning" },
		{ value: "10+ hours", label: "saved a week" },
	],
	decision: "Build a small version for two people first, and buy a full tool only if it gets used.",
	summary: {
		company: "Parity Technologies, London",
		role: "Senior Product Owner, AI & Data",
		timeline: "April 2026 to now",
		team: "Product owner (me), the Comms lead, and an engineer",
		outcome: "A £35K-a-year subscription avoided, 10+ hours a week saved, and adoption grown from 2 people in Comms to 5 teams",
		skills: "Build vs buy, LLM evaluation, adoption",
	},
	card: {
		description: "I made the build-vs-buy call, chose the model by testing two against hand-labelled posts, and launched an MVP for Comms.",
		figures: [
			{ value: "£35K", label: "a year avoided" },
			{ value: "5 teams", label: "using it daily" },
		],
	},
	hero: { kind: "image", src: "/images/social-listening-search-1924.webp", width: 1924, height: 2084, alt: "Screenshot of the social-listening product showing a search for Polkadot, with an AI-generated summary, post counts, sentiment, and sources", caption: "A search for Polkadot in the product, with the AI summary, sentiment, and sources." },
	bodyVisuals: [
		{ after: "the-decision", visual: { kind: "diagram", name: "build-vs-buy", alt: "Decision matrix comparing a commercial social-listening tool with a scoped MVP on cost, scope, labels, and commitment. The commercial tool was quoted at £35K a year and covered far more than Comms needed. The scoped MVP had capped running costs, five sources chosen in discovery, and labels specific to Polkadot. I chose to build.", caption: "The build-vs-buy decision." } },
		{ after: "what-i-did", visual: { kind: "diagram", name: "social-listening-data-flow", alt: "Data flow diagram of the social-listening product. Posts from five public sources are collected into the data platform, pass keyword rules, and are labelled once by Gemini on Vertex AI. Five teams search the labelled posts in an app that allows search by topic but never by author. Posts that users mark irrelevant feed a prompt revision loop.", caption: "How the product collects, labels, and serves posts, with the product decisions marked." } },
	],
	readMinutes: 4,
	updated: "2026-12",
	sections: [
		{
			id: "context",
			heading: "Context",
			title: "Comms checked every site by hand, every day",
			blocks: [
				{ type: "p", text: "Parity builds the core software for Polkadot. Developers, journalists, and the wider community discuss it in public every day, and that conversation shapes its adoption. One person in Comms checked each site by hand every day, judged the tone, and told the right people. Nothing was stored, so nobody could compare the reaction to one release with the last." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			title: "Test demand before paying £35K a year",
			blocks: [
				{ type: "p", text: "The idea came out of a team retreat I led, where each team mapped one pain point that automation could help with. I sat with Comms to walk through their process step by step, and that discovery set the scope: a handful of sources, labels specific to Polkadot, and a history they could search." },
				{ type: "p", text: "Comms already had a quote for a commercial social-listening tool at £35K a year, but it covered far more than they needed. I chose to test demand first with a small version for two people, built on the data platform I already ran, and to commit to a full tool only if it was used." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			title: "I owned the product, and engineering joined once it proved itself",
			blocks: [
				{ type: "p", text: "I own the product end to end, from the scope I wrote with Comms to the privacy rules, the labels, the quality checks, and the roadmap. I built the MVP myself to keep the test cheap, and once it proved its use, it earned engineering support. I still decide what it collects, what it costs, and what ships next." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			title: "Scoped small, kept privacy in, and measured quality",
			blocks: [
				{
					type: "list",
					items: [
						"Scoped it with Comms to five starting sources. I left out sources that were costly to keep running and risky to store, and added X early because Comms wanted it most, with daily and monthly spend caps.",
						"Designed for privacy. People can search by topic but never by author, because a product that can follow individuals would be the wrong thing for a Web3 company to own.",
						"Chose the model on quality and cost. I ran the same 50 posts through a faster and a larger Gemini model and compared both with my own labels, and the faster one matched closely at a fraction of the cost. When a newer version came out, I re-ran stored posts under both and switched once it cut what users marked irrelevant.",
						"Made quality part of the product. Anyone can mark a post as irrelevant, and I used what they flagged to write a second prompt, re-ran stored posts under it, and compared the labels before switching. Uncertain labels carry a confidence marker rather than counting as certain.",
						"Labelled each post once, when it's collected, so costs don't grow with every search.",
						"Took it through Parity's standard procurement review with Legal, Security, and DevOps, the same as any SaaS tool, and built usage tracking into the app to follow adoption.",
					],
				},
			],
		},
		{
			id: "what-happened",
			heading: "What happened",
			title: "Five teams use it every morning",
			blocks: [
				{
					type: "outcomes",
					items: [
						{ lead: "£35K a year avoided:", text: "the commercial subscription was never needed, and running costs are capped" },
						{ lead: "Two people to five teams", text: "in seven months, including Comms, Legal, and developer experience" },
						{ lead: "Irrelevant posts cut from 15–25% a week to 5–10%,", text: "measured by what users marked" },
						{ lead: "10+ hours a week saved:", text: "a two-hour daily manual check became a ten-minute read" },
						{ lead: "Faster response:", text: "during a security incident on the network in autumn 2026, Comms used it to follow the reaction and get Parity's account out early" },
					],
				},
				{ type: "p", text: "Adoption shaped the roadmap. Developer experience asked for more developer conversation, so I measured how active each candidate subreddit was and added the ones with real traffic. Once the pilot proved its use, I also raised the X budget." },
			],
		},
		{
			id: "what-id-do-differently",
			heading: "What I'd do differently",
			title: "Give a promising proof of concept a release process early",
			blocks: [
				{ type: "p", text: "I scoped a proof of concept for two people, and within seven months five teams relied on it each morning, so the release process had to catch up with the adoption. I now give a promising proof of concept a product's release process from the start." },
			],
		},
		{
			id: "how-its-built",
			heading: "How it's built",
			title: "BigQuery, Gemini on Vertex AI, and a Next.js app",
			blocks: [
				{
					type: "list",
					items: [
						"I built the MVP hands-on with Claude Code, on BigQuery, Gemini on Vertex AI, and a Next.js app. An engineer now contributes, and engineering reviews infrastructure changes.",
						"Nightly jobs collect posts from the Polkadot Forum, Reddit, Google News, Stack Overflow, and X into BigQuery. Boolean keyword rules stop obvious collisions, such as polka-dot fashion or price parity, before they reach the model.",
						"Gemini on Vertex AI labels each post once, for sentiment, topics, audience, price talk, and bug reports. It runs in the same Google Cloud project as the data, so posts never leave our environment, and a daily cap limits AI spend.",
						"Each label stores its prompt version, so old posts can be re-run under a new prompt and compared before a switch.",
						"People search in a Next.js app on Cloud Run behind Google sign-in, with separate development, staging, and production environments.",
					],
				},
			],
		},
	],
	publicNote: "Described at a level fit for public sharing, with internal names and data left out. The posts it reads are public.",
};
