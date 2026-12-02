import type { APIRoute } from "astro";
import { site } from "../data/site";

// Rendered on request, so preview and dev deployments can ask crawlers to stay away
// while the live site stays open to search engines and AI crawlers.
export const prerender = false;

export const GET: APIRoute = ({ request }) => {
	const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
	const isPreview = host.replace(/:\d+$/, "").endsWith(`dev.${site.productionHost}`);
	const body = isPreview
		? "User-agent: *\nDisallow: /\n"
		: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
