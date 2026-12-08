# CV Production Workflow — End-to-End (E2E) Test Report

**Target Artifact:** `master-cv-output/Final_Master_CV_Danial_Fachrudin.pdf`
**PDF Size & Pages:** `120,488` bytes | `2` pages (A4, `793.3 x 1122.6 DIPs`)
**Tested PDF SHA-256:** `2D790F4599926A6DEF1D6443B77BFC979600586D6A540333460D3C15AF20CD9F`
**Visual QA Renders:**
- `master-cv-output/CV_Visual_QA/page_1.png` (SHA-256: `E0DCBE6A9598E0EB7E82505D61C740A0227E8D4091FFE742739CE8883A0F5CD5`)
- `master-cv-output/CV_Visual_QA/page_2.png` (SHA-256: `4BE1D9BBA2118517D0CA5C17C9C7A1786AEB56B43136249291554EE114093789`)

**Live Browser-Exported Production PDF (`/resume/print/?role=fullstack`):**
- `master-cv-output/Final_Master_CV_Danial_Fachrudin_Browser.pdf` (`2` pages, A4, `98,259` bytes, SHA-256: `52F8878B4AF109DE4672C77A3CFF9F259AC760F9505B83962BE2C25D8EE1AD76`)
- Browser-Exported Page Renders: `page_1.png` (`657EB6EFD85E5404D7FC1DC502AD7876A9BD4985EEB36BEE98F5345A963000A6`), `page_2.png` (`673E7BE1F66F81B1AF539BE7A17F0EA4FB988E2EA28B25DB477E14FF73755DD0`)

**Test Runner:** `node --test` (`scratch/run_cv_e2e.mjs`, `node:zlib` ToUnicode CMap + PDF stream parser + SHA-256 artifact identity verification)
**Execution Date:** December 8, 2026

---

## Artifact Mismatch Investigation (Root Cause)

- **Uploaded/Inspected Reference PDF:** `C:\Users\Lenovo X13\Downloads\udah 10 per 10 belum.pdf` (`671,582` bytes, `12/8/2026 8:12:12 AM`, SHA-256: `7F521A6B1BCA7806868E1929FB48AF6304E745FFEF0D6954A2D32D2328ED8528`).
- **Root Cause:** That PDF was printed from `localhost:3000/resume/print/?role=fullstack` (visible in its page footer), which read from `src/data/resume/master-profile.ts` and `src/lib/resume/build-resume.ts` before the live Next.js app had been updated with the `FINAL MASTER PROMPT` requirements (`Backend-Focused`, Education section, revised summary, `AstraOps` redaction, and updated work preference).
- **Resolution:** Updated both the standalone Master CV pipeline (`master-cv-output/Final_Master_CV_Danial_Fachrudin.pdf`) **and** the live Next.js `/resume` + `/resume/print` system (`src/`), and added SHA-256 artifact-identity locking to `scratch/run_cv_e2e.mjs`.

---

## E2E Test Matrix (E2E-01 through E2E-15)

| Test ID | Description | Execution Method | Status | Evidence |
|---|---|---|---|---|
| **E2E-01** | Original source files remain unchanged | Automated (SHA-256) | **PASS** | Verified exact SHA-256 hashes of all 3 source PDFs in `C:\Users\Lenovo X13\Downloads\` (`0225169...`, `466EF23...`, `411344F...`) |
| **E2E-02** | Confirmed email appears in final PDF | Automated (PDF text & URI) | **PASS** | `danialfacrudin@gmail.com` extracted from decoded Page 1 text & `mailto:danialfacrudin@gmail.com` URI |
| **E2E-03** | Incorrect email spelling is absent | Automated (PDF text & URI) | **PASS** | Zero matches for `danialfachrudin@gmail.com` in decoded PDF text or `/URI` annotations |
| **E2E-04** | Headline identifies `Full Stack Engineer` as primary identity | Automated (PDF text & `/Title`) | **PASS** | Page 1 contains `Full Stack Engineer \| Backend-Focused \| Go, Node.js, TypeScript, PostgreSQL`; `/Title` starts with `Danial Fachrudin - Full Stack Engineer` |
| **E2E-05** | `Backend-Focused` appears as specialization | Automated (PDF text & `/Title`) | **PASS** | Verified in headline, `/Title` metadata, and summary (`Full Stack Engineer (Backend-Focused)`) |
| **E2E-06** | Summary covers `5+ years` since 2021, full-stack & backend strength | Automated (PDF text) | **PASS** | Verified `"Full Stack Engineer (Backend-Focused) with 5+ years of software engineering experience since 2021"` and `"independent commercial software delivery since 2023"`; absent `"nearly six years"` |
| **E2E-07** | Experience dates/progression accurate; internal codename hidden | Automated (PDF text) | **PASS** | Verified `Backend Engineer \| 80&Company (Remote \| Contract)` (`April 2026 – November 2026`), `Full Stack Software Engineer \| Independent Practice & Software Systems (Remote \| Freelance)` (`2021 – Present`), `Operational Management System for PT Trukindo Logistik Prima`; zero matches for `AstraOps` |
| **E2E-08** | Education present & accurate without implying bachelor's degree | Automated (PDF text) | **PASS** | Page 2 contains `SMK Negeri 1 Kepanjen`, `Software Engineering (Rekayasa Perangkat Lunak)`, `GPA: 3.8`; zero matches for `bachelor`/`university`/`B.Sc`/`S.Kom` |
| **E2E-09** | All three selected projects appear in order | Automated (PDF text) | **PASS** | Verified `LendLoop` → `Veloura ERP` → `OpsPilot` order on Page 2 |
| **E2E-10** | All 9 expected hyperlinks embedded and correctly mapped | Automated (PDF `/URI`) | **PASS** | Verified exact set of 9 `/URI` annotations (`mailto:danialfacrudin@gmail.com`, portfolio, GitHub, LinkedIn, LendLoop, Veloura ERP, OpsPilot, Credly, Udemy) |
| **E2E-11** | Text extraction readable in logical reading order | Automated (ToUnicode CMap) | **PASS** | `Pages: 2`, `4` ToUnicode CMaps; verified section order on Pages 1 & 2, absent `Express`, and relocation destinations (`Netherlands, Germany, or the United States`) |
| **E2E-12** | Every rendered page passes visual inspection | Automated PNG check + Visual Inspection | **PASS** | Verified `CV_Visual_QA/page_1.png` & `page_2.png` PNG headers, sizes, freshness vs. PDF mtime, and visually inspected both rendered pages |
| **E2E-13** | Output directory contains required deliverables | Automated (FS check) | **PASS** | Verified `Final_Master_CV_Danial_Fachrudin.pdf`, `CV_Revision_Report.md`, `CV_Content_Audit.md`, `CV_E2E_Test_Report.md`, and `CV_Visual_QA/page_1.png`, `page_2.png` |
| **E2E-14** | Reports & E2E report match exact tested PDF SHA-256 hash | Automated (SHA-256 & text check) | **PASS** | Verified `CV_E2E_Test_Report.md` records `2D790F4599926A6DEF1D6443B77BFC979600586D6A540333460D3C15AF20CD9F` matching the final deliverable PDF |
| **E2E-15** | No unverified claims or placeholders appear | Automated + Audit | **PASS** | Zero `TODO`/`TBD`/`FIXME`/`placeholder` matches; `Express` and unverified metrics excluded |
| **DOCX** | Editable `Final_Master_CV_Danial_Fachrudin.docx` | N/A | **BLOCKED** | `pandoc`, `python-docx`, Microsoft Word, and LibreOffice unavailable in environment |
