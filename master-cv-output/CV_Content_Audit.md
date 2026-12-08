# Independent Content & Factual Integrity Audit

**Audited Document:** `master-cv-output/Final_Master_CV_Danial_Fachrudin.pdf`
**Audit Baseline (Unmodified Source PDFs):**
- `C:\Users\Lenovo X13\Downloads\Danial_Fachrudin_Backend_Engineer_Resume.pdf`
- `C:\Users\Lenovo X13\Downloads\Danial_Fachrudin_Full_Stack_Engineer_Resume.pdf`
- `C:\Users\Lenovo X13\Downloads\Danial_Fachrudin_Software_Engineer_Resume.pdf`

---

## 1. Identity & Positioning Audit

| Check | Requirement | Observed in Final PDF | Status |
|---|---|---|---|
| Primary Identity | Full Stack Engineer | `Full Stack Engineer \| Backend-Focused \| Go, Node.js, TypeScript, PostgreSQL` | PASS |
| Specialization | Backend-Focused | Appears in headline, summary (`Full Stack Engineer (Backend-Focused)`), skills (`Backend` + `Databases` + `Architecture`), and `OpsPilot` | PASS |
| Career Start vs. Business Start | Career 2021; freelance business 2023 | Summary states `5+ years ... since 2021` and `commercial software delivery since 2023`; Experience states `2021–2023` -> `2023` freelance launch | PASS |
| No "nearly six years" overclaim | Use `5+ years` unless starting month proves 6 full years | Uses `5+ years of software engineering experience since 2021` | PASS |
| Confirmed Email | `danialfacrudin@gmail.com` only | `danialfacrudin@gmail.com` in contact bar & `mailto:` URI; zero occurrences of `danialfachrudin@gmail.com` | PASS |

---

## 2. Experience, Education, Projects & Claims Audit

| Area | Verification Against Source Material | Result |
|---|---|---|
| **80&Company** | `Backend Engineer`, `Remote \| Contract`, `April 2026 – November 2026`, stack `TypeScript, Node.js, NestJS, Go`, remote workflows, API reliability, code quality, cross-functional collaboration. No fabricated features or metrics. | VERIFIED |
| **Independent Practice (`2021 – Present`)** | `Full Stack Software Engineer \| Independent Practice & Software Systems (Remote \| Freelance)`, distinguishes `2021–2023` foundational work (including `AWS Academy Cloud Foundations, October 2023`) from `2023+` commercial client systems (`PT Trukindo Logistik Prima`, `PT Veloura Yogyakarta`). | VERIFIED |
| **Internal Name Redaction** | Internal project name `AstraOps` is completely absent; replaced with `Operational Management System for PT Trukindo Logistik Prima`. | VERIFIED |
| **Education** | `SMK Negeri 1 Kepanjen \| Software Engineering (Rekayasa Perangkat Lunak) \| GPA: 3.8`. Does not claim or imply a bachelor's or university degree. | VERIFIED |
| **Technical Skills** | All listed technologies (`Go`, `Node.js`, `TypeScript`, `NestJS`, `REST APIs`, `NATS JetStream`, `React`, `Next.js`, `JavaScript`, `Tailwind CSS`, `TanStack Query`, `PostgreSQL`, `MySQL`, `Redis`, `MongoDB`, `SQL`, `Docker`, `Docker Compose`, `Kubernetes (K3s)`, `GitHub Actions`, `AWS`, `JWT`, `RBAC`, `OAuth 2.0`, `Clerk`, `HMAC SHA-256`, `Vitest`, `Playwright`, `Go Testing`, `pytest`) are backed by source PDFs and portfolio evidence. Unsupported `Express` was excluded. | VERIFIED |
| **Selected Projects** | `LendLoop` (`github.com/dannyportfolio/lendloop`), `Veloura ERP` (`display-veloura.vercel.app`), `OpsPilot` (`github.com/dannyportfolio/OpsPilot`). Exact test counts (`28 Vitest`, `10 Playwright`) match source PDF. Zero fabricated metrics. | VERIFIED |
| **Certifications** | `AWS Academy Graduate - Cloud Foundations - Training Badge` (`www.credly.com/go/mGq9Kiy6`), `The Data Science Course: Complete Data Science Bootcamp 2024` (`ude.my/UC-e8dd0e80-eb41-4b8c-91d3-72ae5a31f040`), `Problem Solving (Basic) \| HackerRank (2023)`. Exact match to source PDFs. | VERIFIED |
| **Work Preference & Relocation** | Prioritizes full-time roles, welcomes contracts, prefers remote-first international work, and states negotiable relocation (`Netherlands`, `Germany`, `United States`) subject to role requirements/sponsorship. | VERIFIED |

---

## 3. Remaining Honest Limitations (Flagged for Recruiter Review)

1. **No Quantified Business/System Metrics for 80&Company or Client Systems:** Per the zero-fabrication rule, latency, throughput, revenue, or user counts were not invented where absent from the source PDFs (only the verified `28 Vitest` and `10 Playwright` test counts from the source PDF are cited).
2. **Education Dates Omitted:** Attendance/graduation years for `SMK Negeri 1 Kepanjen` are absent from the source material and were intentionally omitted rather than guessed.
3. **No `.docx` Deliverable:** Word export was omitted due to the absence of `pandoc`, `python-docx`, Word, or LibreOffice in the execution environment.
