// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const socialListening: CaseStudy = {
	slug: "social-listening",
	order: 5,
	title: "AI social-listening product at Parity",
	shortTitle: "AI social-listening product",
	company: "Parity Technologies",
	colour: "butter",
	result: "I built Parity's AI social-listening product in place of a subscription quoted at £35K a year. Five teams now use it every morning, and it saves 10+ hours a week.",
	summary: {
		company: "Parity Technologies, London",
		role: "Senior Product Owner, AI & Data",
		timeline: "April 2026 to now",
		team: "Product owner (me), the Comms lead, and 3 engineers",
		outcome: "A £35K-a-year subscription avoided, 10+ hours a week saved, and adoption grown from 2 people in Comms to 5 teams",
		skills: "Build vs buy, LLM evaluation, adoption",
	},
	card: {
		description: "I designed and built Parity's AI social-listening product to track the public conversation about Polkadot. I made the build-vs-buy call to launch a scoped MVP for Comms instead of a £35K-a-year subscription. I selected the Gemini model by evaluating two against a hand-labelled sample, then iterated the prompts on errors users flagged after launch. Five teams now use it daily, including Legal and developer experience.",
		figures: [
			{ value: "£35K", label: "a year avoided" },
			{ value: "10+ hours", label: "a week saved" },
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
			blocks: [
				{ type: "p", text: "Parity builds the core software for Polkadot. Developers, journalists, and the wider community discuss it in public every day, and that conversation shapes its adoption. One person in Comms checked each site by hand every day, judged the tone, and told the right people. Nothing was stored, so nobody could compare the reaction to one release with the last." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			blocks: [
				{ type: "p", text: "The idea came out of a team retreat I led, where each team mapped one pain point that automation could help with. I sat with Comms to walk through their process step by step, and that discovery set the scope: a handful of sources, labels specific to Polkadot, and a history they could search." },
				{ type: "p", text: "Comms already had a quote for a commercial social-listening tool at £35K a year, but it covered far more than they needed. I chose to build a small first version for two people instead, so we could test whether it was used before committing to a full tool. AI work has to be cost-effective for its purpose, and a narrow build on the data platform I already ran was the cheaper way to find out." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			blocks: [
				{ type: "p", text: "I own the product end to end, from the scope I wrote with Comms to the prompts, privacy rules, data flow, and scoring. I built most of it hands-on with Claude Code: BigQuery for the data, Gemini on Vertex AI for the labels, and a Next.js search app on Cloud Run behind Google sign-in. I still run its sources, costs, and releases." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			blocks: [
				{
					type: "list",
					items: [
						"Started with five sources (Polkadot Forum, Reddit, Google News, Stack Overflow, and X) and left out Quora and 4chan, where scraping breaks often and adult content would make us liable for what we collected and stored.",
						"Added X because Comms wanted it most, with daily and monthly spend caps and a cost estimate before any pull of history, alongside a daily cap on AI spend.",
						"Designed for privacy: people can search by topic but never by author, because a product that can follow individuals would be the wrong thing for a Web3 company to own.",
						"Chose Gemini on Vertex AI because it runs in the same Google Cloud project as the data, so posts never leave our environment. Before launch I ran the same 50 posts through a faster and a larger Gemini model and compared both with my own labels, and the faster one matched closely at a fraction of the cost. The misses were mostly price talk and off-topic matches, with some sarcasm. When a newer version came out, I re-ran stored posts under both and switched once it cut what users marked irrelevant.",
						"Labelled each post once, when it's collected, so costs don't grow with every search. Each label stores its prompt version, so old posts can be re-run under a new prompt and compared.",
						"Built evaluation into the product: anyone can mark a post as irrelevant, and I used what they flagged to improve the labels. Boolean keyword rules now stop obvious collisions, such as polka-dot fashion or price parity, before they reach the model, and uncertain labels carry a confidence marker rather than counting as certain.",
						"Wrote a second prompt from the flagged posts, re-ran stored posts under it, and compared the labels with the first version before switching. It also labels price talk, audience, and bug reports. Users can filter price talk instead of losing it, because people often start with the price and go on to real criticism.",
						"Took it through Parity's standard procurement review with Legal, Security, and DevOps, the same as any SaaS tool, and built usage tracking into the app to follow adoption.",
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
						{ lead: "10+ hours a week saved:", text: "a two-hour daily manual check became a ten-minute read" },
						{ lead: "Irrelevant posts cut from 15–25% a week to 5–10%,", text: "measured by what users marked" },
						{ lead: "£35K a year avoided:", text: "the commercial subscription was never needed, and running costs are capped" },
						{ lead: "Two people to five teams", text: "in seven months, including Comms, Legal, and developer experience" },
						{ lead: "Faster response:", text: "during a security incident on the network in autumn 2026, Comms used it to follow the reaction and get Parity's account out early. The coverage that followed quoted Parity's post-mortem." },
					],
				},
				{ type: "p", text: "Adoption shaped the roadmap. Developer experience asked for more developer conversation, so I measured how active each candidate subreddit was and added the ones with real traffic. Once the pilot proved its use, I also raised the X budget." },
			],
		},
		{
			id: "what-id-do-differently",
			heading: "What I'd do differently",
			blocks: [
				{ type: "p", text: "I'd set up a staging environment on day one. The product began as a proof of concept for two people, so I released straight to production. By October five teams relied on it each morning, so I added separate development, staging, and production environments and promoted each tested build. I now assume a proof of concept that works will grow, and build the release process for that from the start." },
			],
		},
	],
	publicNote: "Described at a level fit for public sharing, with internal names and data left out. The posts it reads are public.",
};
