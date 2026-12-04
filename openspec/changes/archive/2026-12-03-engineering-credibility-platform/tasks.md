# Tasks

## 1. Phase 2 — Engineering Showcase (Project Filtering & Case Study Resilience)

- [x] 1.1 Create pure domain and technology project filtering helpers in `src/lib/projects/filter-projects.ts` and verify unit tests in `tests/projects.test.ts` pass.
- [x] 1.2 Add bilingual filter controls, active count, and empty-state reset to `src/components/projects/projects-page-content.tsx` (with translations in `src/data/translations.ts` and styles in `src/app/globals.css`) and verify `npm run typecheck`.
- [x] 1.3 Add verified `resilienceScenarios` (normal execution, failure scenario, recovery guarantee) to `src/data/projects.ts` without fabricating metrics, and verify `tests/projects.test.ts` passes.
- [x] 1.4 Build the interactive execution & failure-mode explorer inside `src/components/engineering/case-study-journey.tsx` and `src/components/engineering/case-study-content.tsx`, and verify `npm run lint` and `npm run typecheck`.

## 2. Phase 3 — Technical Authority (Reading UX, Cross-Linking & Static RSS)

- [x] 2.1 Create shared `ReadingProgressBar` (`src/components/motion/reading-progress-bar.tsx`) and `CodeBlock` with copy button (`src/components/ui/code-block.tsx`), and wire active TOC tracking (`useActiveSection`), progress bar, and code copy into `BlogDetailContent` and `EngineeringDetailContent`; verify `npm run lint` and `npm run typecheck`.
- [x] 2.2 Implement deterministic cross-linking in `src/lib/content/related-content.ts` with unit tests in `tests/architecture.test.ts`, and render related projects/notes/articles across `CaseStudyContent`, `BlogDetailContent`, and `EngineeringDetailContent`.
- [x] 2.3 Implement static RSS 2.0 feed route `src/app/feed.xml/route.ts` (`dynamic = "force-static"`) and feed discovery link in `src/app/layout.tsx`, plus XML output checks in `tests/architecture.test.ts` and `tests/e2e.test.ts`.

## 3. Phase 4 — Conversion & Polish (Contact, Command Palette & Audits)

- [x] 3.1 Extract `ContactSection` (`src/components/portfolio/contact-section.tsx`) from `src/app/page.tsx` with one-click Copy Email (`aria-live`) and a zero-backend structured `mailto:` Inquiry Builder (EN/ID translations), and verify `npm run typecheck`.
- [x] 3.2 Build accessible global `CommandPalette` (`src/components/layout/command-palette.tsx`) with `Cmd/Ctrl+K` shortcut, header trigger in `SiteHeader`, and keyboard navigation across routes, resume presets, and theme/locale actions; verify `npm run lint` and `npm run typecheck`.
- [x] 3.3 Run full verification (`npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`, `npx openspec validate --specs`, and `npx openspec validate engineering-credibility-platform`) and inspect rendered routes in a real browser for accessibility, responsiveness, and zero console errors.

## Workflow follow-up

- Archive `engineering-credibility-platform` with `openspec archive` / `openspec-archive-change` workflow and re-run `npx openspec validate --specs` after all tasks are verified complete.
