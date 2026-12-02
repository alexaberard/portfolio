import type { APIRoute } from "astro";
import { homeMarkdown, markdownHeaders } from "../lib/markdown";

export const prerender = true;

export const GET: APIRoute = () => new Response(homeMarkdown(), { headers: markdownHeaders });
