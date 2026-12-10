// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const sesCustomerPortal: CaseStudy = {
	slug: "ses-customer-portal",
	order: 3,
	title: "Next-generation satellite customer portal at SES",
	shortTitle: "Next-generation satellite customer portal",
	company: "SES Satellites",
	colour: "sky",
	headline: "A satellite customer portal that onboarded customers 18% faster in testing",
	result: "SES needed a self-service portal live on the day its O3b mPOWER satellites entered service, and the supplier's backlog couldn't be built from. I redefined the product with SES's account managers and took the MVP into user acceptance testing.",
	stats: [
		{ value: "£7.5M", label: "contracted revenue supported" },
		{ value: "18%", label: "faster onboarding in testing" },
		{ value: "3 sectors", label: "cruise, aviation, and government" },
	],
	decision: "Rewrite the backlog as one MVP definition, and split anything blocked so the rest kept moving.",
	summary: {
		company: "SES Satellites, Munich",
		role: "Product owner for the customer portal",
		timeline: "October 2021 to June 2022",
		team: "Product owner (me), 3 engineers, 2 business leads, a solution architect, and QA",
		outcome: "£7.5M in contracted revenue supported, and onboarding 18% faster in user acceptance testing",
		skills: "Product definition, MVP scope, customer migration",
	},
	card: {
		description: "I led product definition of SES's new self-service portal, from a rewritten backlog to user acceptance testing.",
		figures: [
			{ value: "£7.5M", label: "contracted revenue supported" },
			{ value: "18%", label: "faster onboarding in testing" },
		],
	},
	hero: { kind: "image", src: "/images/ses-the-link-home-full.webp", width: 1420, height: 1940, alt: "The home screen of The Link, SES's customer portal, showing products, quotes, tickets, invoices, and reports", caption: "The Link's home screen, built from the user stories I wrote. Screen from", source: { label: "the UI designer's public portfolio", href: "https://geoffkrawiec.com/pf/ses-the-link-platform/" } },
	bodyVisuals: [
		{ after: "the-decision", visual: { kind: "diagram", name: "ses-integration", alt: "Container diagram of the customer portal and its integrations. Customers in cruise, aviation, and government use the portal for contracts, service and terminal tracking, service performance, and service tickets. The portal calls an integration layer of 11 TM Forum Open APIs, which integrates with SES's back-office systems, including ServiceNow. Customers migrate from the legacy extranet. I owned all 95 user stories, the integration architecture, user acceptance testing, and the extranet retirement plan.", caption: "How the portal connects to SES's back-office systems, with what I owned marked." } },
		{ after: "what-i-did", visual: { kind: "diagram", name: "ses-delivery-plan", alt: "Delivery plan across three workstreams from October 2021 to June 2022. Portal backlog: rewrite all 95 user stories, refinement and sprint demos, train-the-trainer sessions and user guides, then user acceptance testing of the MVP. API architecture: define the integration architecture across 11 TM Forum Open APIs. Customer extranet: keep it running and plan its retirement. After handover in June 2022 the portal launched as The Link.", caption: "The three workstreams I prioritised across." } },
		{ after: "what-i-did", visual: { kind: "image", src: "/images/ses-the-link-service-performance-full.webp", width: 1420, height: 2151, alt: "The service performance screen of The Link, with a chart of performance by service and a service status table", caption: "Service performance, one of the features defined in my user stories. Screen from", source: { label: "the UI designer's public portfolio", href: "https://geoffkrawiec.com/pf/ses-the-link-platform/" } } },
	],
	readMinutes: 3,
	updated: "2026-12",
	sections: [
		{
			id: "context",
			heading: "Context",
			title: "A new satellite system needed a portal on day one",
			blocks: [
				{ type: "p", text: "SES needed a self-service portal for O3b mPOWER, its next-generation satellite system, to replace the old customer extranet before the satellites entered service. Customers in cruise, aviation, and government would use it to manage contracts, track their service and terminals, and raise tickets. The portal had to be live when the satellites entered service, because new customers would onboard there from the first day. When I joined, the supplier that wrote the original requirements had been released, and the backlog they left couldn't be built from." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			title: "Redefine the product before building more of it",
			blocks: [
				{ type: "p", text: "I could patch the supplier's stories one sprint at a time, or redefine the product first. I chose to redefine it, and rewrote all 95 user stories with acceptance criteria so engineering had one consistent definition of the MVP." },
				{ type: "p", text: "Stakeholders also disagreed on parts of the scope, such as how service-level dates should work. Rather than hold the MVP until every question was settled, I split each blocked item into its own story and kept the rest moving." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			title: "I owned the product definition and the backlog",
			blocks: [
				{ type: "p", text: "I owned the product definition and the backlog for a team of 3 engineers, with 2 business leads, a solution architect, and QA. I reviewed the screens with the UI designer in Figma, ran refinement and sprint demos with the business leads, and led user acceptance testing." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			title: "Shaped the MVP around what each sector needed",
			blocks: [
				{
					type: "list",
					items: [
						"Shaped the MVP around what each sector needed, working it through with SES's account managers for cruise, aviation, and government. That set the core features, from real-time service and terminal tracking to service tickets and views customised for each sector.",
						"Planned the retirement of the old extranet. New customers would start on the portal at launch, so I kept the extranet running for current customers and planned their move onto the portal.",
						"Measured time on task in user acceptance testing against the business case's 20% onboarding target.",
						"Ran train-the-trainer sessions so SES's own teams could onboard and support customers after handover.",
					],
				},
			],
		},
		{
			id: "what-happened",
			heading: "What happened",
			title: "Onboarding 18% faster in testing, against a 20% target",
			blocks: [
				{
					type: "outcomes",
					items: [
						{ lead: "£7.5M in contracted revenue", text: "supported by the portal" },
						{ lead: "18% faster onboarding", text: "in user acceptance testing, against a 20% target in the business case" },
						{ lead: "Launched as The Link", text: "after I left, with the MVP in user acceptance testing when I handed over" },
					],
				},
			],
		},
		{
			id: "what-id-do-differently",
			heading: "What I'd do differently",
			title: "Start from how customers used the old extranet",
			blocks: [
				{ type: "p", text: "I rebuilt the backlog from the supplier's scope, and the extranet I was keeping running already showed which features customers used most." },
			],
		},
		{
			id: "how-its-built",
			heading: "How it's built",
			title: "Industry-standard APIs into SES's business systems",
			blocks: [
				{
					type: "list",
					items: [
						"For two months I led the integration design. I defined how the portal would connect to SES's business systems, including ServiceNow, through the telecom industry's standard TM Forum Open APIs, among them Product Catalog, Product Ordering, Service Inventory, and Trouble Ticket.",
					],
				},
			],
		},
	],
	publicNote: "Described at a level fit for public sharing. Customer names and contract details are left out.",
};
