# Design

## Context

DannyPortfolio builds as a static Next.js 16 export (`output: "export"`) deployed to GitHub Pages with strict TypeScript, client-side EN/ID localization (`LocaleContext`), CSS custom property themes (`[data-theme="light" | "dark"]`), and a strict zero-hallucination policy. See `proposal.md` for motivation and scope.

## Goals / Non-Goals

**Goals:**

- Keep all Phase 2–4 capabilities 100% static-export compatible (zero Node.js runtime or backend forms).
- Reuse existing hooks (`useActiveSection`, `useScrollProgress`, `useReducedMotion`) and primitives (`Badge`, `SiteHeader`, `CaseStudyJourney`, `serializeJsonLd`) without duplicating logic.
- Maintain bilingual EN/ID coverage in `src/data/translations.ts` and full keyboard/screen-reader accessibility.

**Non-Goals:**

- Adding third-party UI component libraries, search engines (e.g., Algolia), or form SaaS backends.
- Altering historical claims or fabricating unverified metrics in project resilience scenarios.

## Decisions

1. **Project Filtering Model (`src/lib/projects/filter-projects.ts` + `ProjectsPageContent`)**:
   - Extract pure domain/technology normalization and filtering helpers into `src/lib/projects/filter-projects.ts` so filtering logic is unit-tested in `node --test` and reusable across UI views.
   - Group the 8 projects into clean engineering domains derived from their verified `category` / `architecture` (Distributed & Cloud Systems, Full-Stack Platforms, Commercial ERP & Logistics, Data & Quantitative Systems) plus technology chips for core languages/infra (`Go`, `TypeScript`, `Next.js`, `PostgreSQL`, `Docker`, `AWS Lambda`, `NestJS`, `Python`).
2. **Case Study Execution & Failure-Mode Explorer (`CaseStudyResilience` inside `CaseStudyJourney` / `CaseStudyContent`)**:
   - Extend `Project` with an optional `resilienceScenarios` array (verified failure modes and recovery mechanisms already documented in `problem`, `challenge`, `architecture`, and `implementation`—never invented benchmarks).
   - Provide a three-mode segmented switch (`Normal Execution`, `Failure Scenarios`, `Recovery Guarantees`) tied to the existing `architectureSteps` pipeline so visitors see _which stage_ handles each failure (e.g., `ChainFlow`'s ambiguous RPC timeout → `PREPARED` checkpoint + `TransactionByHash` reconciliation before retry).
3. **Reading Progress, Active TOC & Code Copy (`BlogDetailContent` & `EngineeringDetailContent`)**:
   - Extract a shared `CodeBlock` component (`src/components/ui/code-block.tsx`) with clipboard copy + fallback feedback and a shared `ReadingProgressBar` (`src/components/motion/reading-progress-bar.tsx`) backed by `useScrollProgress()`.
   - Wire `useActiveSection` into the sticky `.case-index` TOC on both blog posts and engineering notes.
4. **Cross-Linking (`src/lib/content/related-content.ts`)**:
   - Derive related projects, blog posts, and engineering notes deterministically from explicit curated mappings + technology/tag overlap, keeping links accurate and bilingual.
5. **Static RSS 2.0 Feed (`src/app/feed.xml/route.ts`)**:
   - Use Next.js App Router `GET` route handler with `export const dynamic = "force-static"` (matching `sitemap.ts` and `robots.ts`) to emit `out/feed.xml` cleanly with XML entity escaping and `<link rel="alternate" type="application/rss+xml" ... />` in `src/app/layout.tsx`.
6. **Zero-Backend Contact Conversion & Command Palette**:
   - Extract `ContactSection` into `src/components/portfolio/contact-section.tsx` with one-click Copy Email and a compact Inquiry Builder (`engagementType`, `targetTimeline`, `optionalNotes`) that constructs an encoded `mailto:` href.
   - Mount `CommandPalette` in `SiteChrome` with a subtle header trigger (`Cmd/Ctrl+K`) and full keyboard navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`), focus restoration, and zero external dependencies.

## Risks / Trade-offs

- **Static `mailto:` limitations** → Visitors without a local mail client still have one-click Copy Email + pre-formatted inquiry summary copy fallback so conversion never dead-ends.
- **Client bundle size from Command Palette index** → Keep the search index lightweight (titles, slugs, categories, tags only; no full article body prose) inside a dedicated client module.
- **Turbopack / CSS changes** → Keep new styles cleanly scoped inside `src/app/globals.css` using existing tokens (`--surface`, `--line`, `--accent`, `--text`, `--muted`) and validate via `npm run build` + `npm test`.
