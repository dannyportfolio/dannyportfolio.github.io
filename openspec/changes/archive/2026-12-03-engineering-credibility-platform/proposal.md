# Proposal

## Why

DannyPortfolio already presents verified projects, bilingual technical articles, and a single-source-of-truth ATS resume generator, but international technical recruiters, engineering managers, CTOs, and prospective clients still lack fast ways to filter systems by stack, inspect failure-and-recovery behavior inside case studies, navigate deep technical reading with RSS syndication, or initiate structured inquiries. Evolving the site into an Engineering Credibility Platform across Phases 2–4 closes those discovery, technical-depth, and conversion gaps while preserving static GitHub Pages delivery (`output: "export"`).

## What Changes

- **Phase 2 — Engineering Showcase**:
  - Add domain and technology filtering on `/projects/` (`ProjectsPageContent`) with live result counts and reset controls.
  - Upgrade `/case-studies/[slug]/` (`CaseStudyContent` + `CaseStudyJourney`) with an interactive **Execution & Failure-Mode Explorer** demonstrating normal execution, failure scenarios, and verified recovery strategies derived from each project's real architecture.
- **Phase 3 — Technical Authority**:
  - Enhance `/blog/[slug]/` and `/engineering/[slug]/` with a reading progress bar, sticky Table of Contents active-section tracking, and copy-to-clipboard buttons on code blocks.
  - Add cross-links connecting related projects, engineering notes, and blog articles via typed tag/slug associations.
  - Generate a static RSS 2.0 feed at `/feed.xml` (`src/app/feed.xml/route.ts` with `dynamic = "force-static"`) and expose feed discovery metadata in `src/app/layout.tsx`.
- **Phase 4 — Conversion & Polish**:
  - Upgrade `/#contact` with a one-click Copy Email action (with `aria-live` feedback) and a lightweight, zero-backend Inquiry Builder that formats a structured `mailto:` brief by engagement type and scope.
  - Add an accessible global Command Palette (`Cmd+K` / `Ctrl+K` plus subtle header trigger) to jump directly to projects, case studies, blog posts, engineering notes, resume role presets, or theme/locale switches.
  - Complete keyboard accessibility, reduced-motion, contrast, and responsive audits across all new surfaces.

**Out of Scope**:

- Backend APIs, databases, form-submission servers, analytics trackers, or CMS integrations (site remains 100% static export on GitHub Pages).
- Inventing unverified metrics, client names, degrees, or employer deliverables.
- Rewriting existing blog prose or altering existing resume role presets.

## Capabilities

### New Capabilities

_(None — all additions extend the existing `portfolio-core` and `engineering-blog` capability boundaries.)_

### Modified Capabilities

- `portfolio-core`: Add project domain/technology filtering on `/projects/`, interactive normal/failure/recovery architecture explorer on `/case-studies/[slug]/`, copy-email and structured `mailto:` inquiry builder on `/#contact`, and global keyboard command palette navigation.
- `engineering-blog`: Add reading progress bar, active-section Table of Contents tracking, code-block copy controls, cross-links to related projects/articles/notes, and static `/feed.xml` RSS 2.0 generation.

## Impact

- **Routes & Static Export**: Adds static `src/app/feed.xml/route.ts` (`out/feed.xml`) and updates `src/app/layout.tsx` alternate feed link.
- **Data Modules**: Extends `src/data/projects.ts` (verified execution/failure/recovery scenarios & related-reading links), `src/data/blog.ts` / `src/data/engineering.ts` (related project/note cross-links), and `src/data/translations.ts` (full EN/ID UI strings).
- **Components & Styles**: Updates `ProjectsPageContent`, `CaseStudyJourney`, `CaseStudyContent`, `BlogDetailContent`, `EngineeringDetailContent`, `SiteHeader` / `SiteChrome`, `src/app/page.tsx` contact section, and `src/app/globals.css`.
- **Tests**: Expands `tests/` unit & SSG E2E verification for project filtering helpers, RSS XML output, case study resilience models, and static `out/feed.xml` checks.
