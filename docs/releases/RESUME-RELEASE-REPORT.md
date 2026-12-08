# Resume System Release Report

**Release Date:** December 8, 2026
**Target Identity:** `Full Stack Engineer | Backend-Focused | Go, Node.js, TypeScript, PostgreSQL`
**Release Commit SHA:** `1611ff7c14a95f81f7eb8c97f3a327142940fca2`

---

## 1. Release Summary

Finalized, audited, verified end-to-end in a real browser, committed, pushed, and deployed the updated **Full Stack Engineer (Backend-Focused)** resume system across both the live Next.js portfolio (`/`, `/resume`, `/resume/print/?role=fullstack`) and the standalone Master CV deliverables (`master-cv-output/`).

Key released improvements:

- **Positioning Alignment:** Established `Full Stack Engineer` as the primary identity with `Backend-Focused` specialization (`Full Stack Engineer | Backend-Focused | Go, Node.js, TypeScript, PostgreSQL`) consistently across headline, summary, skills, experience, projects, and PDF metadata.
- **Confirmed Contact & Education:** Locked email strictly to `danialfacrudin@gmail.com` and added verified vocational education (`SMK Negeri 1 Kepanjen | Software Engineering (Rekayasa Perangkat Lunak) | GPA: 3.8`) without implying a bachelor's or university degree.
- **Continuous Career Narrative (`2021 – Present`):** Preserved `Backend Engineer | 80&Company (Remote | Contract, April 2026 - November 2026)` and consolidated `Full Stack Software Engineer | Independent Practice & Software Systems (Remote | Freelance, 2021 - Present)` distinguishing `2021–2023` systems/API/database engineering from `2023+` independent commercial client delivery.
- **Internal Codename Redaction:** Replaced `AstraOps` across all resume/experience outputs with `Operational Management System for PT Trukindo Logistik Prima`.
- **Work Preferences & Mobility:** Updated preferences to prioritize full-time opportunities, welcome contract engagements, prefer remote-first international collaboration, and state negotiable relocation (`Netherlands, Germany, or the United States`).
- **Print & Layout Polish:** Adjusted `.resume-contact` (`8.85pt`) and `.resume-cert-item` (`8.5pt` / `8.1pt`) in CSS and bullet priority tags so `/resume/print/?role=fullstack` renders cleanly across 2 A4 pages with single-line contact bar and lead progression bullet.

---

## 2. Production Source Changes

Committed in `1611ff7c14a95f81f7eb8c97f3a327142940fca2` (`9` files, `+94 / -89`):

- `src/data/resume/master-profile.ts` — Confirmed email/LinkedIn, consolidated `independent-engineering` (`2021 - Present`) with `Full Stack Software Engineer` title, redacted `AstraOps` from CV experience and project title, added `SMK Negeri 1 Kepanjen` (`GPA: 3.8`), and updated work arrangement & relocation preferences.
- `src/data/resume/role-presets.ts` — Updated `rolePresets.fullstack.tagline` to `Backend-Focused | Go, Node.js, TypeScript, PostgreSQL`.
- `src/lib/resume/build-resume.ts` — Removed `(Open to Remote & Relocation)` from header location, added `Full Stack Engineer (Backend-Focused)` summary synthesis for `role === "fullstack"` honoring dynamic `getEngineeringYears()`, and standardized `Work Preference` label.
- `src/data/profile.ts` — Aligned `targetRoles.fullstack` subtitle and summary with `Backend-Focused` positioning.
- `src/data/experience.ts` — Updated `independent-engineering` homepage summary, redacted `AstraOps`, and updated role-seeking note.
- `src/data/translations.ts` — Updated bilingual (`en` / `id`) `home.experienceDescription` to reflect full-time and contract engineering openness.
- `src/app/globals.css` — Refined `.resume-contact` and `.resume-cert-item` print typography.
- `tests/resume.test.ts` — Updated timeline (`2` entries: `April 2026 - November 2026`, `2021 - Present`) and education (`1` entry: `SMK Negeri 1 Kepanjen`) assertions.
- `openspec/specs/resume-system/spec.md` — Updated `Timeline Honesty and Verified Vocational Education` scenario.

---

## 3. Quality Assurance

All checks executed on the committed production code (`1611ff7`):

| Check            | Command                                                                   | Result             | Scope                                                                                       |
| ---------------- | ------------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------- |
| Typecheck        | `npm run typecheck`                                                       | **PASS**           | Full TypeScript codebase (`tsc --noEmit`)                                                   |
| Lint             | `npm run lint`                                                            | **PASS**           | `eslint .` across repository                                                                |
| Formatting       | `.\node_modules\.bin\prettier.cmd --check src tests openspec docs`        | **PASS**           | All source, test, OpenSpec, and docs files                                                  |
| OpenSpec         | `npx openspec validate --specs`                                           | **PASS** (`5/5`)   | All 5 baseline specs (`resume-system` included)                                             |
| Production Build | `npm run build` (`NEXT_PUBLIC_SITE_URL=https://dannyportfolio.github.io`) | **PASS**           | `44/44` static routes exported to `out/`                                                    |
| Test Suite       | `npm test`                                                                | **PASS** (`42/42`) | Unit, resume, certifications, journey, motion, projects, and `out/` SSG E2E tests           |
| CV E2E & Parity  | `node --test scratch/run_cv_e2e.mjs scratch/verify_browser_pdf.mjs`       | **PASS** (`13/13`) | PDF text extraction, `/URI` checks, SHA-256 verification, and Master vs. Browser PDF parity |

---

## 4. Browser E2E Verification

### Local Production Export (`http://127.0.0.1:4173/resume/print/?role=fullstack`)

- **Browser:** Playwright Chromium
- **Network & Console:** `14/14` HTTP `200 OK` responses; `0` console errors; `0` console warnings.
- **Layout & Links:** `scrollWidth: 1019 <= innerWidth: 1034` (`docOverflow: false`), `9/9` valid hyperlinks, zero `AstraOps`, zero `danialfachrudin@gmail.com`.
- **Print Workflow:** Clicked `"Print / Save as PDF"` button (`window.print()` invoked, `document.title === "Danial_Fachrudin_Full_Stack_Engineer_Resume"`); exported `master-cv-output/Final_Master_CV_Danial_Fachrudin_Browser.pdf` (`2` pages, A4, `98,259` bytes).
- **Visual Inspection:** Rendered both pages to PNG and visually verified alignment, readability, and parity with `master-cv-output/Final_Master_CV_Danial_Fachrudin.pdf`.

---

## 5. Git Information

- **Repository:** `https://github.com/dannyportfolio/dannyportfolio.github.io.git` (`origin`)
- **Branch:** `main`
- **Commit SHA:** `1611ff7c14a95f81f7eb8c97f3a327142940fca2`
- **Commit Message:** `fix(resume): finalize backend-focused full-stack resume system`
- **Push Status:** Pushed `72e7687..1611ff7` to `origin/main` (`git ls-remote origin refs/heads/main` confirmed `1611ff7c14a95f81f7eb8c97f3a327142940fca2`).

---

## 6. Deployment Information

- **Provider:** GitHub Pages (`.github/workflows/deploy-pages.yml`)
- **Production URL:** `https://dannyportfolio.github.io`
- **Workflow Run ID:** `47965052960` (`https://github.com/dannyportfolio/dannyportfolio.github.io/actions/runs/47965052960`)
  - `build` job (`147136734833`): **SUCCESS** (`1m42s`)
  - `deploy` job (`147137540102`): **SUCCESS** (`10s`)
- **Live Post-Deployment Verification (Playwright Chromium against `https://dannyportfolio.github.io`):**
  - `https://dannyportfolio.github.io/` — Loaded (`hasOverflow: false`, `0` console errors, full-time/contract note present).
  - `https://dannyportfolio.github.io/resume/?role=fullstack` — Loaded (`Full Stack Engineer | Backend-Focused | Go, Node.js, TypeScript, PostgreSQL` and `SMK Negeri 1 Kepanjen` present).
  - `https://dannyportfolio.github.io/resume/print/?role=fullstack` — Loaded (`hasOverflow: false`, `0` console errors, `9/9` links, `danialfacrudin@gmail.com` verified, `SMK Negeri 1 Kepanjen` + `GPA: 3.8` verified, `LendLoop`/`Veloura ERP`/`OpsPilot` verified, `AstraOps` absent, `danialfachrudin@gmail.com` absent, relocation countries verified).
  - Live Production PDF Exported & Inspected: `2` pages, A4, `98,259` bytes, visual parity verified.

---

## 7. Artifact Integrity

| Artifact                                                                                      | Size            | SHA-256                                                            |
| --------------------------------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------ |
| `master-cv-output/Final_Master_CV_Danial_Fachrudin.pdf`                                       | `120,488` bytes | `2D790F4599926A6DEF1D6443B77BFC979600586D6A540333460D3C15AF20CD9F` |
| `master-cv-output/Final_Master_CV_Danial_Fachrudin_Browser.pdf` (local production export)     | `98,259` bytes  | `52F8878B4AF109DE4672C77A3CFF9F259AC760F9505B83962BE2C25D8EE1AD76` |
| Live production browser PDF (`https://dannyportfolio.github.io/resume/print/?role=fullstack`) | `98,259` bytes  | `A65756EEFEEE38F057B587A1B42804B623EC161033D9F46CE682AC9FCDC0D471` |
| `master-cv-output/CV_Visual_QA/page_1.png`                                                    | `407,528` bytes | `E0DCBE6A9598E0EB7E82505D61C740A0227E8D4091FFE742739CE8883A0F5CD5` |
| `master-cv-output/CV_Visual_QA/page_2.png`                                                    | `375,650` bytes | `4BE1D9BBA2118517D0CA5C17C9C7A1786AEB56B43136249291554EE114093789` |
| Release Commit (`origin/main`)                                                                | —               | `1611ff7c14a95f81f7eb8c97f3a327142940fca2`                         |

---

## 8. Outstanding Issues

1. **Certification Row Line Wrap in Next.js Browser Print (`Arial` font):** On Page 2 of the browser-exported `/resume/print/?role=fullstack` PDF, `(2024)` after `The Data Science Course: Complete Data Science Bootcamp 2024 | Udemy` wraps onto a second line under the course name due to `Arial` glyph width, whereas the standalone `Final_Master_CV_Danial_Fachrudin.pdf` (`Segoe UI`) keeps that row on one line.
2. **Editable `.docx` Not Generated:** `Final_Master_CV_Danial_Fachrudin.docx` was not generated because `pandoc`, `python-docx`, Microsoft Word, and LibreOffice are unavailable in the local environment.
3. **Unverified Gaps Intentionally Preserved:** No performance/revenue metrics were fabricated for `80&Company` or freelance engagements, attendance years for `SMK Negeri 1 Kepanjen` remain omitted, and spoken language proficiencies remain omitted.
