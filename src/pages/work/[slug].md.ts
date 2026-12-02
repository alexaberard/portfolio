import type { APIRoute, GetStaticPaths } from "astro";
import type { CaseStudy } from "../../content/types";
import { caseStudies } from "../../content/work";
import { caseStudyMarkdown, markdownHeaders } from "../../lib/markdown";

export const prerender = true;

export const getStaticPaths: GetStaticPaths = () =>
	caseStudies.map((study) => ({ params: { slug: study.slug }, props: { study } }));

export const GET: APIRoute = ({ props }) =>
	new Response(caseStudyMarkdown((props as { study: CaseStudy }).study), { headers: markdownHeaders });
