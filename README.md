# Danial Fachrudin Portfolio

A fast, data-driven Next.js portfolio and ATS-friendly resume platform for a backend-focused software engineer.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Validate production quality with:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
npm test
npx openspec validate --specs
```

## Edit content

All portfolio and resume content comes from typed modules under `src/data/`:

- `resume/master-profile.ts` — canonical single source of truth for identity, timeline, skills, experience, projects, certifications, and `informationGaps`
- `resume/role-presets.ts` — deterministic 4-role presets (`software`, `backend`, `fullstack`, `systems`)
- `profile.ts`, `skills.ts`, `experience.ts`, `education.ts` — portfolio views derived from `masterProfile`
- `projects.ts` — project cards, system briefs, and case study architecture steps
- `engineering.ts` — engineering notes and algorithm complexity reference
- `blog.ts` & `posts/` — bilingual engineering blog articles
- `journey.ts` — five-year personal engineering archive

Unverified facts stay tracked inside `masterProfile.informationGaps` and are never fabricated or rendered.

## Resume generator

Visit `/resume` and choose Software Engineer, Backend Engineer, Full Stack Engineer, or Systems & Cloud Engineer. Selection changes the summary, skill category order, bullet emphasis, and project priority deterministically from `masterProfile`. Standard and Detailed formats share the exact same data. `/resume/print` produces an A4, selectable-text document that can be saved through the browser print dialog.

## Deployment

Pushes to `main` are formatted, linted, typechecked, built as a static Next.js export (`out/`), verified with `npm test`, and deployed automatically to GitHub Pages via `.github/workflows/deploy-pages.yml`. The production site is available at [dannyportfolio.github.io](https://dannyportfolio.github.io).
