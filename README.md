# cyril-fischer.com

Source of my personal site, [cyril-fischer.com](https://www.cyril-fischer.com). It is a one-page portfolio in French: who I am, my work experience, my education and my CV to download, plus a legal notice page.

## Stack

- Next.js 16 (App Router, static pages, React Compiler)
- React 19 and TypeScript
- Tailwind CSS 4, with my own colour tokens
- Radix UI for the menu, Motion for the scroll animations
- Vitest and Testing Library
- Vite+ (Oxlint and Oxfmt), and Husky with lint-staged before each commit
- GitHub Actions for the checks, Vercel for hosting

## Run it locally

You need Node.js 26 and pnpm 12.

```bash
pnpm install
pnpm dev
```

The site runs on [localhost:3000](http://localhost:3000).

## Scripts

| Command           | What it does                      |
| ----------------- | --------------------------------- |
| `pnpm dev`        | Development server                |
| `pnpm build`      | Production build                  |
| `pnpm start`      | Serves the production build       |
| `pnpm test`       | Tests in watch mode               |
| `pnpm lint`       | Oxlint, through Vite+             |
| `pnpm type-check` | Route types, then TypeScript      |
| `pnpm format`     | Formats the code with Oxfmt       |
| `pnpm validate`   | Lint, type check and format check |

## Project layout

```text
src/
  app/          pages, metadata, sitemap, robots
  components/   page sections (shared) and UI pieces (ui)
  config/       all the content of the site
  lib/          small helpers
```

There is no database: texts, experiences and education are typed objects in `src/config`.

## CI and deployment

Every push and pull request on `main` and `dev` runs the format check, lint, type check and tests. Vercel builds a preview for each branch and deploys `main` to production.

## Rights

The code is here to be read. The texts, photos and logo are mine: please ask before reusing them.
