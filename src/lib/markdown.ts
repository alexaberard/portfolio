// Builds the Markdown version of each page from the same content the HTML pages use.
import { about, additionalWork, additionalWorkHeading, shortBio, stats } from "../content/home";
import { resume } from "../content/resume";
import type { Block, CaseStudy } from "../content/types";
import { caseStudies } from "../content/work";
import { contact, hero, site } from "../data/site";

export const markdownHeaders = { "Content-Type": "text/markdown; charset=utf-8" };

const abs = (path: string) => new URL(path, site.url).href;

export const caseStudyPath = (slug: string) => `/work/${slug}/`;
export const caseStudyMarkdownPath = (slug: string) => `/work/${slug}.md`;

function blockToMarkdown(block: Block): string {
	switch (block.type) {
		case "p":
			return block.text;
		case "list":
			return block.items.map((item) => `- ${item}`).join("\n");
		case "outcomes":
			return block.items.map((item) => `- **${item.lead}** ${item.text}`.trimEnd()).join("\n");
	}
}

const contactLine = `${site.email} · [LinkedIn](${site.linkedin})`;

export function homeMarkdown(): string {
	const cards = caseStudies.map((study) =>
		[
			`### [${study.title}](${abs(caseStudyMarkdownPath(study.slug))})`,
			study.card.description,
			`**${study.card.figures.map((figure) => `${figure.value} ${figure.label}`).join(" · ")}**`,
		].join("\n\n"),
	);
	const more = additionalWork.map((card) =>
		[
			`### ${card.title} at ${card.company}`,
			`*${card.figure.value} ${card.figure.label} · ${card.second}*`,
			card.description,
		].join("\n\n"),
	);

	return [
		`# ${site.name}`,
		site.roleLine,
		`## ${hero.headlineStart}${hero.headlineAccent}${hero.headlineEnd}`,
		hero.intro,
		stats.map((stat) => `- **${stat.value}** ${stat.label}`).join("\n"),
		"## Case studies",
		...cards,
		`## ${additionalWorkHeading}`,
		...more,
		`## ${about.heading}`,
		...about.paragraphs,
		`## ${contact.heading}`,
		contact.text,
		`${contactLine} · [Resume](${abs("/resume.md")})`,
		`Last updated ${site.lastUpdated}`,
	].join("\n\n") + "\n";
}

export function caseStudyMarkdown(study: CaseStudy): string {
	const { summary } = study;
	const table = [
		"| | |",
		"|---|---|",
		`| Company | ${summary.company} |`,
		`| My role | ${summary.role} |`,
		`| Timeline | ${summary.timeline} |`,
		`| Team | ${summary.team} |`,
		`| Outcome | ${summary.outcome} |`,
		`| Skills | ${summary.skills} |`,
	].join("\n");
	const sections = study.sections.flatMap((section) => [
		`## ${section.heading}`,
		...section.blocks.map(blockToMarkdown),
	]);

	return [
		`# ${study.title}`,
		study.result,
		table,
		...sections,
		`*${study.publicNote}*`,
		`By ${site.name}, ${site.roleLine}. More work: ${abs("/index.md")}`,
	].join("\n\n") + "\n";
}

export function resumeMarkdown(): string {
	const roles = resume.experience.map((role) =>
		[
			`### ${role.title}, ${role.company}`,
			`${role.location} · ${role.dates}`,
			role.bullets.map((bullet) => `- ${bullet}`).join("\n"),
		].join("\n\n"),
	);

	return [
		`# ${site.name}`,
		`${site.location} · ${contactLine} · [${site.productionHost}](${site.url})`,
		"## Summary",
		resume.summary,
		"## Skills",
		resume.skills.map((group) => `- **${group.label}:** ${group.items}`).join("\n"),
		"## Experience",
		...roles,
		"## Achievements & Leadership",
		resume.achievements.map((item) => `- ${item}`).join("\n"),
		"## Certifications",
		resume.certifications.map((item) => `- ${item}`).join("\n"),
		"## Education",
		resume.education.map((item) => `- ${item.degree}, ${item.school}, ${item.year}`).join("\n"),
	].join("\n\n") + "\n";
}

export function llmsText(): string {
	const studies = caseStudies.map(
		(study) => `- [${study.title}](${abs(caseStudyMarkdownPath(study.slug))}): ${study.result}`,
	);

	return [
		`# ${site.name}`,
		`> ${shortBio}`,
		`${site.roleLine}. ${contact.text}`,
		"## Pages",
		[
			`- [Home](${abs("/index.md")}): who Alexa is, her results, five case studies, and additional work`,
			`- [Resume](${abs("/resume.md")}): the full public resume`,
		].join("\n"),
		"## Case studies",
		studies.join("\n"),
		"## Contact",
		`- Email: ${site.email}\n- LinkedIn: ${site.linkedin}`,
	].join("\n\n") + "\n";
}
