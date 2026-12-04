// Approved case-study copy. Do not reword: every line here was signed off.
import type { CaseStudy } from "../types";

export const sesCustomerPortal: CaseStudy = {
	slug: "ses-customer-portal",
	order: 3,
	title: "Next-generation satellite customer portal at SES",
	shortTitle: "Next-generation satellite customer portal",
	company: "SES Satellites",
	colour: "sky",
	result: "I led product definition of the self-service customer portal for O3b mPOWER, SES's next-generation satellite system. I took it from a rewritten backlog through user acceptance testing of the MVP, and it launched as The Link, supporting £7.5M in contracted revenue.",
	summary: {
		company: "SES Satellites, Munich",
		role: "Product owner on the scrum team (job title: Senior IT Business Systems Analyst)",
		timeline: "October 2021 to June 2022",
		team: "Product owner (me), 3 engineers, 2 business leads, a solution architect, and QA",
		outcome: "£7.5M in contracted revenue supported, and a projected 20% cut in customer onboarding time",
		skills: "Product definition, backlog ownership, API integration",
	},
	card: {
		description: "I led product definition of the self-service customer portal for O3b mPOWER, SES's next-generation satellite system. I took it from a rewritten backlog through user acceptance testing of the MVP, and it launched as The Link.",
		figures: [
			{ value: "£7.5M", label: "in contracted revenue supported" },
			{ value: "20%", label: "faster onboarding projected" },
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
			blocks: [
				{ type: "p", text: "O3b mPOWER needed a new self-service portal to replace SES's customer extranet before the satellites entered service. Customers in the cruise, aviation, and government sectors would use it to manage contracts, monitor service performance, and raise tickets. When I joined, the third-party supplier that wrote the original requirements had been released, and the backlog they left couldn't be built from." },
			],
		},
		{
			id: "the-decision",
			heading: "The decision",
			blocks: [
				{ type: "p", text: "I could patch the supplier's stories one sprint at a time, or rewrite the backlog. I chose to rewrite all 95 user stories with acceptance criteria, so engineering had one consistent definition of the product. Stakeholders also held conflicting requirements, so I split any blocked item into its own story and kept the MVP moving while those were settled." },
			],
		},
		{
			id: "my-role",
			heading: "My role",
			blocks: [
				{ type: "p", text: "I owned the backlog and the product requirements, reviewed the screens with the UI designer in Figma, ran refinement and sprint demos, and led user acceptance testing. For two months I was also interim solution architect and led the portal's API and integration design." },
			],
		},
		{
			id: "what-i-did",
			heading: "What I did",
			blocks: [
				{
					type: "list",
					items: [
						"Turned specifications into build-ready features, including real-time service and terminal tracking, service tickets, and interfaces customised for the cruise, aviation, and government sectors.",
						"Defined the integration architecture across 11 TM Forum Open APIs, the telecom industry's standard REST APIs, to connect the portal to SES's back-office systems, including ServiceNow.",
						"Prioritised across three workstreams: the portal backlog, the API architecture, and the existing extranet, which had to keep running while I planned its retirement and the customer migration.",
						"Led user acceptance testing for the MVP with test scenarios and defect triage.",
						"Ran train-the-trainer sessions and wrote the user guides, so internal teams could onboard and support customers.",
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
						{ lead: "£7.5M in contracted revenue", text: "supported by the portal" },
						{ lead: "20% faster onboarding", text: "projected for new customers" },
						{ lead: "95 user stories", text: "rewritten with acceptance criteria, and engineering never blocked mid-sprint" },
						{ lead: "Launched as The Link", text: "after I left, with the MVP in user acceptance testing when I handed over" },
					],
				},
			],
		},
		{
			id: "what-id-do-differently",
			heading: "What I'd do differently",
			blocks: [
				{ type: "p", text: "I'd use the old extranet's usage data to decide which features the MVP needed. I rebuilt the backlog from the supplier's scope, and the extranet I was keeping running already showed what customers used most." },
			],
		},
	],
	publicNote: "Described at a level fit for public sharing. Customer names and contract details are left out.",
};
