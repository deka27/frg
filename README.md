# Ferradal Research Group

Website for the Ferradal Research Group, a neuroimaging lab at Indiana University studying the developing human brain.

Built with [Astro](https://astro.build) and vanilla CSS; the hero features a Three.js point-cloud brain.

## Commands

| Command           | Action                       |
| :---------------- | :--------------------------- |
| `npm install`     | Install dependencies         |
| `npm run dev`     | Start the dev server         |
| `npm run build`   | Build to `./dist/`           |
| `npm run preview` | Preview the production build |

## Editing content

- **Team** — `src/data/team.yaml`
- **Publications** — `src/data/publications.yaml`
- **Research directions** — Markdown in `src/content/research/` (each file is a card + a `/research/<slug>` page)
- **News** — Markdown in `src/content/news/` (each file is a `/news/<slug>` post)
- **Site name, tagline, links** — `src/consts.ts`

Add or remove an entry by adding or removing its YAML record / Markdown file.
