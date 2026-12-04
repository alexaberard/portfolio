// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const socialListening: CaseStudy = {
	slug: "social-listening",
	order: 3,
	title: "AI social-listening product at Parity",
	result: "Five teams read the answer each morning in an AI social-listening product I built in place of a subscription quoted at £35K a year, and it saves them 10+ hours a week.",
	summary: {
		company: "Parity Technologies, London",
		role: "Senior Product Owner, AI & Data. I ran discovery, set the scope, designed the product, and built most of it myself",
		timeline: "April 2026 to now",
		team: "Me, with the Comms lead as the business owner. An engineer contributed code",
		outcome: "10+ hours a week saved, use grown from two people in Comms to five teams, and a £35K-a-year subscription never needed",
		skills: "Build vs buy, LLM evaluation, adoption",
	},
	card: {
		description: "I designed and built Parity's AI social-listening product to track the public conversation about Polkadot. I made the build-vs-buy call to launch a scoped MVP for Comms instead of a £35K-a-year subscription. I selected the Gemini model by evaluating two against a hand-labelled sample, then iterated the prompts on errors users flagged after launch. Five teams now use it daily, including Legal and developer experience.",
		figures: [
			{ value: "£35K", label: "a year avoided" },
			{ value: "10+ hours", label: "a week saved" },
		],
	},
	visuals: ["build-vs-buy", "label-evaluation"],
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
						"Chose Gemini on Vertex AI because it runs in the same Google Cloud project as the data, so posts never leave our environment. Before launch I ran the same 50 posts through a faster and a larger Gemini model and compared both with my own labels, and the faster one matched closely at a fraction of the cost. When a newer version came out, I re-ran stored posts under both and switched once it cut what users marked irrelevant.",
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
