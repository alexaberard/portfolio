// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const b2bOrderingPortal: CaseStudy = {
	slug: "b2b-ordering-portal",
	order: 2,
	title: "First B2B ordering portal at International Paper",
	result: "I led product ownership of International Paper's first B2B ordering portal. By the time I left, 30 enterprise customers were using it, and it was projected at $10M in revenue over 5 years.",
	summary: {
		company: "International Paper, Memphis",
		role: "Technical Business Analyst. I stepped into the product owner role for the backlog",
		timeline: "2019 to 2021, live for a year before I left in May 2021",
		team: "6 people in the company's first Scrum team: developers, a scrum master, the business's product owner, and me, with Security and Legal",
		outcome: "30 enterprise customers live, $10M projected over 5 years, and still live today as IP GoBox",
		skills: "Customer discovery, go-to-market, backlog ownership",
	},
	card: {
		description: "I led product ownership of International Paper's first B2B ordering portal, built at Amazon's request and still live today as IP GoBox. I ran discovery with Amazon's packaging buyers and inside sales reps, owned the backlog through an Amazon pilot, and led a staged rollout from a read-only MVP to self-service ordering.",
		figures: [
			{ value: "30", label: "enterprise customers live" },
			{ value: "$10M", label: "projected revenue over 5 years" },
		],
	},
	visuals: ["release-plan", "gobox-still"],
	readMinutes: 3,
	updated: "2026-12",
	sections: [
		{
			id: "context",
			heading: "Context",
			blocks: [
				{ type: "p", text: "International Paper's box customers were large enterprises that ordered by phoning or emailing a sales rep they trusted. When Amazon asked for digital self-service, the company had no online ordering at all. International Paper was reported at the time to make close to half of Amazon's boxes, so the first version had to work for them. The business case also depended on moving other enterprise accounts online after Amazon." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			blocks: [
				{ type: "p", text: "I started with discovery. I joined calls with Amazon's packaging buyers, sat with the inside sales reps who took phone and email orders to map what customers asked them most, and worked through the system requirements with the team that ran the box plants' order and inventory system. Most calls were customers checking stock or chasing an order rather than placing one, and the orders themselves were mostly reorders of the same products." },
				{ type: "p", text: "During the build, writing orders back into that system took far longer than planned. I could hold the launch until ordering was ready, or release what worked and add ordering in stages. A read-only version would already answer most of those calls, so I chose to release in three stages. Customers could first check stock and track orders, then place orders with a person checking each one, and finally order on their own. The plant system's team and I agreed the threshold for that last step together: 8 weeks of orders written back with no errors. Removing the human check was a joint call based on the data." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			blocks: [
				{ type: "p", text: "I owned the backlog: I wrote and refined every user story with its acceptance criteria, planned each release, and ran sprint reviews. I also wrote the SLA, process flows, and architecture diagram, and led testing, including user acceptance testing with customers. I built the Power BI reporting that tracked recurring users, feature usage, retention, and churn. To support go-live, I wrote the user manual and customer training and sent a fortnightly update to the customers in our demos. The commercial team wrote the business case and chose Amazon as the pilot customer, the developers built the product, and the business's product owner gave final sign-off." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			blocks: [
				{
					type: "list",
					items: [
						"Prioritised a read-only MVP over waiting for full ordering, so customers could start using the portal while the hardest integration was finished.",
						"Kept a human in the loop on every order when ordering went live, because a wrong order in a plant's system is hard to undo.",
						"Cut the dashboards that the developers and I both wanted, since no customer had asked for them, and shipped a plain table with CSV export to protect the launch date.",
						"Ran a three-month pilot with Amazon alone, and added their request for order history by ship-to location before opening the portal to other accounts.",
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
						{ lead: "30 enterprise customers", text: "had logged in or ordered by May 2021, counted from my usage reporting" },
						{ lead: "$10M in revenue", text: "projected over 5 years in the commercial team's business case" },
						{ lead: "Adoption in stages:", text: "customers used the stock check first and kept their rep for orders, then ordering grew steadily once the human check came off" },
						{ lead: "Still live:", text: "International Paper was promoting the portal as IP GoBox in November 2025, four years after I left" },
					],
				},
				{ type: "p", text: "Customers who had always phoned a trusted rep started with the low-risk task, and the staged release let them move online at their own pace." },
			],
		},
		{
			id: "what-id-do-differently",
			heading: "What I'd do differently",
			blocks: [
				{ type: "p", text: "I'd measure phone and email orders before launch. We could see customers moving online, but without a baseline I couldn't show how many orders had shifted from the phone to the portal." },
			],
		},
	],
	publicNote: "Described at a level fit for public sharing. System names and customer data are left out.",
};
