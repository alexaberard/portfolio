# alexa-berard.com

Alexa Berard's portfolio site: an Astro app styled with Tailwind CSS v4 and shadcn/ui, deployed to AWS with SST.

**Every push to `main` deploys to the live site.** Work on a branch and open a pull request.

## Commands

Run from the repository root. Requires Node 22.23.4 or later.

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server on http://localhost:4321 |
| `npx astro check` | Type-check `.astro`, `.ts` and `.tsx` files |
| `npm run build` | Production build into `dist/` |

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/site.ts` | Site-wide copy and links (name, role line, hero, contact, navigation) |
| `src/content/` | Approved page copy: the home page, the four case studies and the resume |
| `src/components/visuals/` | The diagrams and screenshots used on the home page and case studies |
| `public/` | Images, the social sharing card and `resume.pdf` |
| `src/lib/markdown.ts` | Builds the Markdown version of every page and `llms.txt` from that copy |
| `src/layouts/Layout.astro` | Page shell: head tags, header, footer, analytics |
| `src/components/` | Header, footer and shared components |
| `src/pages/` | One file per route |
| `src/styles/global.css` | Design tokens (colours, fonts) for the light and dark themes |

See [AGENTS.md](AGENTS.md) for how deployment works and the conventions to follow.
