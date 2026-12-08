# CV Revision Report — Master CV (`Full Stack Engineer | Backend-Focused`)

**Candidate:** Danial Fachrudin
**Target Identity:** Full Stack Engineer — Backend-Focused
**Date:** December 8, 2026
**Output Directory:** `master-cv-output/`

**Deliverables:**
- `master-cv-output/Final_Master_CV_Danial_Fachrudin.pdf` (2 pages, A4, 120,488 bytes, SHA-256: `2D790F4599926A6DEF1D6443B77BFC979600586D6A540333460D3C15AF20CD9F`)
- `master-cv-output/CV_Revision_Report.md`
- `master-cv-output/CV_Content_Audit.md`
- `master-cv-output/CV_E2E_Test_Report.md`
- `master-cv-output/CV_Visual_QA/page_1.png` (SHA-256: `E0DCBE6A9598E0EB7E82505D61C740A0227E8D4091FFE742739CE8883A0F5CD5`)
- `master-cv-output/CV_Visual_QA/page_2.png` (SHA-256: `4BE1D9BBA2118517D0CA5C17C9C7A1786AEB56B43136249291554EE114093789`)
- *Note on `.docx`:* `Final_Master_CV_Danial_Fachrudin.docx` was not generated because `pandoc`, `python-docx`, Microsoft Word (`winword`), and LibreOffice (`soffice`) are unavailable in this environment to generate and verify `.docx` reliably without introducing unnecessary dependencies.

---

## 1. Major Revisions Implemented

1. **Positioning Override (`Full Stack Engineer — Backend-Focused`):**
   - Updated the headline to **`Full Stack Engineer | Backend-Focused | Go, Node.js, TypeScript, PostgreSQL`** and PDF document title metadata to `Danial Fachrudin - Full Stack Engineer (Backend-Focused) Master CV`.
   - Re-aligned the summary, skills, experience, and project ordering so **Full Stack Engineer** is unmistakably the primary identity with **Backend-Focused** as the technical specialization.
2. **Confirmed Email & Personal Details:**
   - Locked email strictly to **`danialfacrudin@gmail.com`** (verified across all three original source PDFs; excluded the incorrect `danialfachrudin@gmail.com` variant).
   - Preserved verified links: `dannyportfolio.github.io`, `github.com/dannyportfolio`, `linkedin.com/in/danialfachrudin23`, and location `Indonesia`.
3. **Education Section Added:**
   - Added `SMK Negeri 1 Kepanjen | Software Engineering (Rekayasa Perangkat Lunak) | GPA: 3.8` on Page 2, presented cleanly as vocational engineering education without implying a university/bachelor's degree.
4. **Professional Summary Rewritten (`74 words`, 4 sentences):**
   - Communicates `5+ years of software engineering experience since 2021` (avoiding unverified "nearly six completed years"), full-stack web application delivery (`React`, `Next.js`), backend specialization (`Go`, `TypeScript`, `Node.js`, `PostgreSQL`, `MySQL`), independent commercial delivery since 2023, international remote contract work, and end-to-end production ownership.
5. **Experience Section & Internal Project Name Redaction:**
   - Kept `Backend Engineer | 80&Company (Remote | Contract, April 2026 – November 2026)` with factual remote contract deliverables (`TypeScript`, `Node.js`, `NestJS`, `Go`).
   - Consolidated `2021 – Present` under `Full Stack Software Engineer | Independent Practice & Software Systems (Remote | Freelance)` with explicit `2021–2023` foundational engineering -> `2023–Present` commercial client delivery progression.
   - Replaced the internal project codename (`AstraOps`) with **`Operational Management System for PT Trukindo Logistik Prima`** while preserving `Veloura ERP` for `PT Veloura Yogyakarta`.
6. **Balanced Technical Skills (7 Categories):**
   - Organized into `Backend`, `Frontend`, `Databases`, `Architecture`, `DevOps & Infrastructure`, `Security`, and `Testing`.
   - Excluded `Express` because zero evidence exists in the source PDFs or portfolio codebase.
7. **Selected Projects Reordered (`LendLoop -> Veloura ERP -> OpsPilot`):**
   - Ordered to match Full Stack primary identity + strong backend specialization: `LendLoop` (Next.js/React/TypeScript/Clerk/Convex/n8n/Vitest/Playwright) -> `Veloura ERP` (Next.js/TypeScript/PostgreSQL append-only ledger/multi-warehouse ERP) -> `OpsPilot` (Go Hexagonal Architecture/AWS Lambda/PostgreSQL/JWT/migrations/rate limiting).
8. **Work Preference & Relocation Updated:**
   - **Work Preference:** Seeking full-time software engineering opportunities with openness to contract engagements; remote-first international collaboration preferred.
   - **Relocation:** International relocation is negotiable (including the Netherlands, Germany, or the United States), subject to role requirements and sponsorship arrangements.
9. **Visual Regression Fix & Portfolio Sync:**
   - Initial visual inspection of Page 1 caught `Engineering)` wrapping onto a second line in the `Full Stack Software Engineer` role header; tightened metadata label to `(Remote | Freelance)` and verified single-line header alignment on re-render.
   - Synced the live Next.js `/resume` and `/resume/print` application (`src/data/resume/master-profile.ts`, `src/data/resume/role-presets.ts`, `src/lib/resume/build-resume.ts`, `src/data/profile.ts`, `tests/resume.test.ts`, `openspec/specs/resume-system/spec.md`) so `localhost:3000/resume/print/?role=fullstack` also reflects these exact improvements (resolving the mismatch seen in `C:\Users\Lenovo X13\Downloads\udah 10 per 10 belum.pdf`).
