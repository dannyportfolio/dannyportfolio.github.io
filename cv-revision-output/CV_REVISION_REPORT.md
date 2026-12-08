# CV Revision & Optimization Report

**Candidate:** Danial Fachrudin
**Date:** December 7, 2026
**Source Files Inspected (Unmodified):**
- `C:\Users\Lenovo X13\Downloads\Danial_Fachrudin_Backend_Engineer_Resume.pdf` (2 pages)
- `C:\Users\Lenovo X13\Downloads\Danial_Fachrudin_Full_Stack_Engineer_Resume.pdf` (2 pages)
- `C:\Users\Lenovo X13\Downloads\Danial_Fachrudin_Software_Engineer_Resume.pdf` (2 pages)

**Cross-Checked Repository Sources (Read-Only):**
- `src/data/resume/master-profile.ts`
- `src/data/resume/role-presets.ts`
- `src/data/projects.ts`
- `src/data/certifications.ts`
- `src/lib/resume/build-resume.ts`

**Generated Outputs:**
- `cv-revision-output/Danial_Fachrudin_Backend_Engineer_Resume.pdf` (2 pages, A4, 120,355 bytes)
- `cv-revision-output/Danial_Fachrudin_Full_Stack_Engineer_Resume.pdf` (2 pages, A4, 116,514 bytes)
- `cv-revision-output/CV_REVISION_REPORT.md`

---

## 1. Major Changes Made

1. **Separated and Differentiated Target Positioning:**
   - Replaced the near-identical template summaries and identical experience bullet order with role-specific summaries, skill taxonomy ordering, experience framing, and project selections tailored to **Backend Engineer** vs. **Full Stack Engineer** roles.
2. **Consolidated `2021 – Present` Experience & Updated Career Framing:**
   - Updated experience framing from `"5+ years of hands-on experience (since 2021)"` to `"nearly six years of software engineering experience since 2021"` to accurately reflect December 2026 standing without splitting tenure into artificial sub-counts.
   - Consolidated the separate `2023 – Present` (`Independent Software Engineer & Founder`) and `2021 – 2023` (`Software Engineer`) entries into a single cohesive **`Freelance Software Engineer | Independent Practice & Software Systems (Remote) | 2021 – Present`** block so ATS parsers and recruiters immediately see an unbroken ~6-year engineering track while transparently noting the progression from foundational backend/web systems (`2021–2023`) to freelance client practice (`2023–Present`), and explicitly signaling openness to full-time and contract job openings in both the Professional Summary and Additional Information.
   - Removed `"Founder"` to keep solo consulting/engineering positioning credible for engineering hiring managers, and replaced passive `"started / vocational training"` phrasing with active systems-building accomplishments.
3. **Added Verified Education Section:**
   - Added `SMK Negeri 1 Kepanjen | Software Engineering (Rekayasa Perangkat Lunak) | CGPA: 3.8` on Page 2 of both resumes (previously omitted in the source PDFs).
4. **Removed Premature Relocation Claims:**
   - Removed `(Open to Remote & Relocation)` from the header contact line and removed `"Open to relocating to the Netherlands, Germany, or the United States"` from Additional Information in general-purpose resumes, replacing it with an accurate availability statement (`Indonesia` in header; open to full-time/contract engagements across remote, hybrid, or on-site arrangements and international opportunities).
5. **Upgraded PDF Print & Layout Quality:**
   - Eliminated browser print headers/footers (`12/5/26, 8:10 PM`, `Danial_Fachrudin_...`, `https://dannyportfolio.github.io/resume/print/?role=...`, `1/2`) that appeared in all three source PDFs.
   - Standardized an executive A4 single-column design system (`#0F2A4A` navy, `#1E293B` charcoal, `#475569` slate gray, `#FFFFFF` background) with explicit Page 1 / Page 2 structure, aligned dates/links, single-line certification rows, and non-breaking compound hyphenated terms (`fixed-term`, `multi-warehouse`, `server-side`, etc.) to prevent ATS text-extraction splits.

---

## 2. Professional Positioning Improvements

- **Backend Engineer Resume (`Danial_Fachrudin_Backend_Engineer_Resume.pdf`):**
  - Headline: `Backend Engineer | Go, Node.js, TypeScript, PostgreSQL, Distributed Systems`.
  - Summary (74 words): Leads with nearly six years of software engineering experience since 2021, highlighting Go, TypeScript, Node.js, PostgreSQL/MySQL schema design, transactional outbox workflows, idempotency, multi-tenant RBAC/JWT/OAuth 2.0, cloud delivery (AWS Lambda, Docker, Kubernetes), freelance client ownership since 2023, international contract work, and explicit openness to full-time and contract roles.
- **Full Stack Engineer Resume (`Danial_Fachrudin_Full_Stack_Engineer_Resume.pdf`):**
  - Headline: `Full Stack Engineer | Next.js, React, TypeScript, Node.js, Go, PostgreSQL`.
  - Summary (77 words): Leads with nearly six years of software engineering experience since 2021, highlighting end-to-end web product delivery across React, Next.js, TypeScript, Node.js, Go, PostgreSQL/MySQL, REST APIs, signed webhooks, Clerk/JWT/RBAC/OAuth 2.0, automated testing, Docker, CI/CD across freelance client work since 2023 and remote contracts, and explicit openness to full-time and contract roles.

---

## 3. Experience Descriptions Rewritten

All three experience blocks were rewritten using **Action + Technical Implementation + Engineering Purpose** without inventing unverified metrics, responsibilities, or systems:

1. **Backend Engineer — 80&Company (`Remote · Contract`, `April 2026 – November 2026`)**
   - *Before:* Generic phrasing (`"Delivered backend engineering tasks..."`, `"Contributed remotely..."`).
   - *After:* Concrete engineering phrasing grounded in the verified environment (`TypeScript, Node.js, NestJS, Go`), emphasizing server-side feature implementation, API reliability, code quality standards, distributed remote workflows, and cross-team alignment under a fixed-term international contract.
2. **Freelance Software Engineer — Independent Practice & Software Systems (`Remote`, `2021 – Present`)**
   - *Consolidation Rationale:* Replaced the two back-to-back independent entries (`2023 – Present` and `2021 – 2023`) with one unified `2021 – Present` entry (6 focused bullets) while keeping the `80&Company` remote contract separate at the top. Both resumes open with a transparent progression bullet covering `2021–2023` backend/web/SQL systems and AWS Academy Cloud Foundations (`October 2023`) leading into commercial client delivery from `2023` onward—avoiding any false implication that paid freelance clients began in 2021.
   - *Backend Emphasis:* Prioritizes commercial architecture & delivery (`AstraOps` for PT Trukindo Logistik Prima; `Veloura ERP` for PT Veloura Yogyakarta), PostgreSQL/MySQL relational schemas and transactional workflows (indexing, migrations, append-only ledgers, state machines), Go/TypeScript/Node.js REST APIs and HMAC-signed webhooks, server-side RBAC/JWT/OAuth 2.0, and Docker/CI/CD serverless operations & post-handoff debugging.
   - *Full Stack Emphasis:* Leads with end-to-end product delivery from client acquisition and workflow scoping through production handoff, Next.js/React/TypeScript/Tailwind CSS UIs and dashboards paired with Node.js/Go REST APIs, PostgreSQL/MySQL transactional workflows, portal security (RBAC/JWT/OAuth 2.0/boundary validation), and Docker/CI/CD deployment & maintenance.

---

## 4. Project Selection Rationale

- **Backend Resume Selected Projects (Page 2):**
  1. **ChainFlow** (`github.com/dannyportfolio/Chainflow-Blockchain-Engine`): Flagship distributed systems and Go 1.27 project demonstrating four-binary Clean Architecture, PostgreSQL 17 Transactional Outbox + NATS JetStream, two-level state machines with fencing leases, EIP-1559 signing checkpoints, multi-provider RPC circuit-breaker failover, and Prometheus/OpenTelemetry observability.
  2. **OpsPilot** (`github.com/dannyportfolio/OpsPilot`): Demonstrates Go hexagonal architecture, dual-runtime `http.Handler` (standalone HTTP server + ARM64 AWS Lambda behind API Gateway HTTP API v2 via AWS SAM), JWT-derived multi-tenancy, RBAC, per-IP rate limiting, versioned SQL migrations, and OpenAPI 3.1.
  3. **Veloura ERP** (`display-veloura.vercel.app`): Commercial client production system for PT Veloura Yogyakarta, framed for backend depth—append-only PostgreSQL inventory ledger, atomic transactions, production/sales order state machines, server-enforced RBAC, and Zod boundary validation.
- **Full Stack Resume Selected Projects (Page 2):**
  1. **LendLoop** (`github.com/dannyportfolio/lendloop`): Flagship full-stack build combining Next.js, React, TypeScript, Clerk authentication, Convex ACID backend, zero-trust server-side RBAC, transactional outbox + HMAC SHA-256 signed webhooks to n8n, idempotent scheduled reminders, and automated testing (28 Vitest + 10 Playwright E2E tests).
  2. **Veloura ERP** (`display-veloura.vercel.app`): Commercial full-stack ERP for PT Veloura Yogyakarta connecting modular Next.js/TypeScript/Tailwind CSS workflows (production, procurement, multi-warehouse inventory, B2B/D2C sales) with an append-only PostgreSQL ledger, order state machines, and RBAC.
  3. **OpsPilot** (`github.com/dannyportfolio/OpsPilot`): Demonstrates strong backend, API contract (OpenAPI 3.1), security (JWT/RBAC), and serverless AWS Lambda/PostgreSQL ownership complementing frontend product engineering.

---

## 5. ATS Optimization Decisions

- **Single-Column Layout & Clean Reading Order:** Avoided multi-column sidebars, tables, decorative icons, skill bars, and profile photos so ATS parsers read sections top-to-bottom deterministically.
- **Embedded ToUnicode Fonts & Selectable Text:** Generated via Chromium PDF engine with local `Segoe UI` font embedding (4 ToUnicode CMaps verified per PDF) and verified readable OCR/text extraction.
- **Preserved Hyphenated Terms Across Line Breaks:** Prevented line-break hyphen splits (e.g., `fixed-term`, `multi-warehouse`, `server-side`) using `white-space: nowrap` spans on compound terms after initial OCR testing showed Chrome breaking `fixed-term` and `multi-warehouse` across lines.
- **Role-Prioritized Skill Grouping:** Reordered skill categories so Backend Resume leads with `Backend & Languages`, `Databases & Data Integrity`, and `Architecture & Distributed Systems`, while Full Stack Resume leads with `Frontend Engineering`, `Backend & APIs`, and `Databases & Data Modeling`.
- **Evidence-Only Keyword Discipline:** Excluded unsupported technologies (see Section 6) and omitted proficiency modifiers (`Expert`, `Senior`, etc.).

---

## 6. Information That Could Not Be Verified / Discrepancies Flagged

1. **Email Address Discrepancy (`danialfacrudin@gmail.com` vs. `danialfachrudin@gmail.com`):**
   - All three source PDFs (`Backend`, `Full_Stack`, `Software`) and `src/data/resume/master-profile.ts` list **`danialfacrudin@gmail.com`** (without `h`).
   - Section 10 of your revision instructions listed **`danialfachrudin@gmail.com`** (with `h`).
   - Per the strict non-guessing rule, the generated PDFs preserve the verifiable source PDF email (`danialfacrudin@gmail.com`). **Please confirm which address is your active inbox; if `danialfachrudin@gmail.com` is the intended address, regenerate with that spelling.**
2. **Unsupported Technologies Excluded (`Express`, `Fastify`, `Kotlin`, `Java`):**
   - `Express`, `Fastify`, and `Kotlin` appear in the prompt's general skill list (Section 4) but have **zero supporting evidence** across all three source PDFs and the portfolio repository (`src/`).
   - `Java` has a 2022 Indonesian-titled Udemy course in `src/data/certifications.ts` (`Pemrograman Java : Pemula sampai Mahir`), but no project or experience evidence in the three source PDFs.
   - To comply with the zero-fabrication and no-ATS-stuffing rules, `Express`, `Fastify`, `Java`, and `Kotlin` were excluded from the Technical Skills sections.
3. **Education Attendance / Graduation Years:**
   - `SMK Negeri 1 Kepanjen`, `Software Engineering (Rekayasa Perangkat Lunak)`, and `CGPA: 3.8` were provided in your prompt, but start/graduation years were not specified in the prompt or source PDFs. Years were intentionally omitted rather than guessed.
4. **80&Company Specific Deliverables & Measurable Metrics:**
   - Both the source PDFs and `src/data/resume/master-profile.ts` (`informationGaps`) lack verified deliverable names, system metrics, or quantitative outcomes for the `80&Company` contract (`April 2026 – November 2026`) and commercial freelance engagements. No metrics or specific project features were invented.
5. **Spoken Languages & Additional Repository Certifications:**
   - Spoken language proficiencies (e.g., Indonesian, English) are not documented in the source PDFs (`masterProfile.languages` is empty), so no Language section was fabricated.
   - Note that `src/data/certifications.ts` in the portfolio repository also contains three verified Indonesian-titled Udemy certificates not present in the three source PDFs (`Docker : Pemula sampai Mahir` 2023, `Project Management untuk Profesional` 2024, and `Pemrograman Java : Pemula sampai Mahir` 2022). These were left out to stay aligned with the three source PDFs, though `Docker : Pemula sampai Mahir` could be added if desired.

---

## 7. Remaining Recommendations

1. **Confirm Email Spelling Immediately:** Verify whether `danialfacrudin@gmail.com` or `danialfachrudin@gmail.com` is correct before sending applications, and align `src/data/resume/master-profile.ts` if needed.
2. **Add Specific Deliverables/Outcomes for `80&Company` and Client Work:** If NDA permits, adding 1–2 concrete engineering deliverables (e.g., specific API domains, queue/worker systems, latency/reliability improvements, or test coverage) for `80&Company` and `AstraOps`/`Veloura ERP` will strengthen senior-level impact.
3. **Add Education Years & Spoken Languages:** Confirm graduation year for `SMK Negeri 1 Kepanjen` and verified English/Indonesian proficiency levels if applying to international roles where language fluency is screened.
4. **Tailor Relocation Line Per Application:** Keep relocation omitted on general-purpose resumes; add a concise, truthful target-country line only when applying to roles explicitly requiring relocation to that country.
5. **Portfolio Experience Consolidation Synced:** The consolidated `2021 – Present` (`Freelance Software Engineer | Independent Practice & Software Systems`) structure and openness-to-roles note have also been applied to `src/data/resume/master-profile.ts`, `src/data/experience.ts`, `src/data/translations.ts`, `tests/resume.test.ts`, and `openspec/specs/resume-system/spec.md`. Note that `src/data/education.ts` / `masterProfile.education` and `/resume/print/` layout remain unchanged unless you also want the live portfolio resume builder synced with Education, summary rewrites, and relocation removal.
