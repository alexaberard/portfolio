import type { CaseStudy } from "../types";
import { aiAgents } from "./ai-agents";
import { aiPortfolio } from "./ai-portfolio";
import { b2bOrderingPortal } from "./b2b-ordering-portal";
import { sesCustomerPortal } from "./ses-customer-portal";
import { socialListening } from "./social-listening";

/** The five case studies, in home-page order. */
export const caseStudies: CaseStudy[] = [aiPortfolio, b2bOrderingPortal, sesCustomerPortal, aiAgents, socialListening].sort(
	(a, b) => a.order - b.order,
);

export function getCaseStudy(slug: string): CaseStudy | undefined {
	return caseStudies.find((study) => study.slug === slug);
}
