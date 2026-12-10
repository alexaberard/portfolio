// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const b2bOrderingPortal: CaseStudy = {
	slug: "b2b-ordering-portal",
	order: 2,
	title: "First B2B ordering portal at International Paper",
	shortTitle: "First B2B ordering portal",
	company: "International Paper",
	colour: "peach",
	headline: "International Paper's first online ordering portal, still live as IP GoBox",
	result: "Amazon asked International Paper for online ordering, and the company had none. I led discovery with its buyers and released the portal in stages, from checking stock online to ordering without a rep.",
	stats: [
		{ value: "30", label: "enterprise customers live" },
		{ value: "$10M", label: "5-year revenue forecast at launch" },
		{ value: "Still live", label: "as IP GoBox, four years after I left" },
	],
	decision: "Ship a read-only portal first, because most calls were about stock and order status, not new orders.",
	summary: {
		company: "International Paper, Memphis",
		role: "Product owner for the ordering portal",
		timeline: "2019 to 2021",
		team: "Product owner (me), 3 engineers, a scrum master, and the business lead",
		outcome: "30 enterprise customers live, $10M 5-year revenue forecast at launch, and still live today as IP GoBox",
		skills: "Customer discovery, go-to-market, backlog ownership",
	},
	card: {
		description: "Amazon asked for online ordering. I led discovery with its buyers and a staged launch to self-service. Still live as IP GoBox.",
		figures: [
			{ value: "30", label: "enterprise customers live" },
			{ value: "$10M", label: "5-year revenue forecast at launch" },
		],
	},
	hero: { kind: "image", src: "/images/ip-gobox-cart-1920.webp", width: 1920, height: 850, alt: "The IP GoBox order screen, with delivery date, PO number, and order quantities for two products", caption: "IP GoBox today, from International Paper's", source: { label: "public product demo", href: "https://www.internationalpaper.com/packaging-services/gobox" } },
	bodyVisuals: [
		{ after: "context", visual: { kind: "image", src: "/images/ip-gobox-inventory-1920.webp", width: 1920, height: 730, alt: "The IP GoBox inventory screen, with filters and a table of current inventory on hand, unit counts, last ordered dates, and next order quantities", caption: "Checking stock in IP GoBox today, from International Paper's", source: { label: "public product demo", href: "https://www.internationalpaper.com/packaging-services/gobox" } } },
		{ after: "the-decision", visual: { kind: "diagram", name: "release-plan", alt: "Release plan in three stages. Stage 1 is a read-only MVP where customers check stock and track orders. Stage 2 is ordering with a person checking each order. A release gate of 8 weeks of orders written back with no errors leads to stage 3, self-service ordering. Access moved from a three-month pilot with Amazon alone to other enterprise accounts and then 30 enterprise customers by May 2021.", caption: "The staged rollout, from a read-only MVP to self-service ordering." } },
		{ after: "what-happened", visual: { kind: "image", src: "/images/ip-gobox-orders-1920.webp", width: 1920, height: 912, alt: "The IP GoBox orders screen, a table of orders with status, due date, location, item, purchase order, and quantities ordered and shipped", caption: "Tracking orders in IP GoBox today, from International Paper's", source: { label: "public product demo", href: "https://www.internationalpaper.com/packaging-services/gobox" } } },
	],
	readMinutes: 3,
	updated: "2026-12",
	sections: [
		{
			id: "context",
			heading: "Context",
			title: "Amazon wanted online ordering, and there was none",
			blocks: [
				{ type: "p", text: "International Paper's box customers were large enterprises that ordered by phoning or emailing a sales rep they trusted. When Amazon asked for digital self-service, the company had no online ordering at all. International Paper was reported at the time to make close to half of Amazon's boxes, so the first version had to work for them. The business case also depended on moving other enterprise accounts online after Amazon." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			title: "Release what works, then add ordering in stages",
			blocks: [
				{ type: "p", text: "I started with discovery. I joined calls with Amazon's packaging buyers, sat with the inside sales reps who took phone and email orders to map what customers asked them most, and worked through the system requirements with the team that ran the box plants' order and inventory system. Most calls were customers checking stock or chasing an order rather than placing one, and the orders themselves were mostly reorders of the same products." },
				{ type: "p", text: "During the build, writing orders back into that system took far longer than planned. I could hold the launch until ordering was ready, or release what worked and add ordering in stages. A read-only version would already answer most of those calls, so I chose to release in three stages. Customers could first check stock and track orders, then place orders with a person checking each one, and finally order on their own. The plant system's team and I agreed the threshold for that last step together: 8 weeks of orders written back with no errors." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			title: "I owned the backlog, the releases, and adoption",
			blocks: [
				{ type: "p", text: "I led product ownership on International Paper's first scrum team. I owned the backlog and every user story, planned each release, ran sprint reviews, and led user acceptance testing with customers. The commercial team wrote the business case and chose to pilot with Amazon alone, and I planned the roadmap around that pilot. I also set up the reporting that tracked adoption, from recurring users and feature usage to retention and churn, and supported the go-live with the user manual, customer training, and a fortnightly update to the customers in our demos." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			title: "Protected the launch by cutting what customers didn't ask for",
			blocks: [
				{
					type: "list",
					items: [
						"Prioritised a read-only MVP over waiting for full ordering, so customers could start using the portal while the hardest integration was finished.",
						"Kept a human in the loop on every order when ordering went live, because a wrong order in a plant's system is hard to undo.",
						"Cut the dashboards that the engineers and I both wanted, since no customer had asked for them, and shipped a plain table with CSV export to protect the launch date.",
						"Used the three-month Amazon pilot to test the roadmap, and added their request for order history by ship-to location before opening the portal to other accounts.",
					],
				},
			],
		},
		{
			id: "what-happened",
			heading: "What happened",
			title: "Customers moved online at their own pace",
			blocks: [
				{
					type: "outcomes",
					items: [
						{ lead: "30 enterprise customers", text: "had logged in or ordered by May 2021, counted from my usage reporting" },
						{ lead: "$10M", text: "in 5-year revenue forecast at launch, based on customers' ordering history and their migration to the portal" },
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
			title: "Measure phone orders before launch",
			blocks: [
				{ type: "p", text: "We could see customers moving online, but without a baseline I couldn't show how many orders had shifted from the phone to the portal." },
			],
		},
	],
	publicNote: "Described at a level fit for public sharing. System names and customer data are left out.",
};
