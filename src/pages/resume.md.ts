import type { APIRoute } from "astro";
import { markdownHeaders, resumeMarkdown } from "../lib/markdown";

export const prerender = true;

export const GET: APIRoute = () => new Response(resumeMarkdown(), { headers: markdownHeaders });
