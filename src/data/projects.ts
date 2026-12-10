export type LocalizedText = {
  en: string;
  id: string;
};

export type ArchitectureStep = {
  id: string;
  label: { en: string; id: string };
  description: { en: string; id: string };
};

export type ResilienceScenario = {
  id: string;
  stepId: string;
  title: LocalizedText;
  normalExecution: LocalizedText;
  failureScenario: LocalizedText;
  recoveryStrategy: LocalizedText;
};

export type Project = {
  slug: string;
  name: string;
  domain: string;
  url: string;
  githubUrl?: string; // Only populated when a verified public repo exists
  summary: LocalizedText;
  category: LocalizedText;
  highlights: { en: string[]; id: string[] };
  technologies: string[];
  problem: LocalizedText;
  challenge: LocalizedText;
  architecture: LocalizedText;
  contributions: { en: string[]; id: string[] };
  reliability: LocalizedText;
  implementation: { en: string[]; id: string[] };
  caseStudy: boolean;
  isNew?: boolean;
  architectureSteps: ArchitectureStep[];
  resilienceScenarios: ResilienceScenario[];
};

export const projects: Project[] = [
  {
    slug: "wms-laravel-rust",
    name: "Manufacturing Warehouse Management System (WMS)",
    domain: "github.com/dannyportfolio/WMS-Laravel-Rust",
    url: "https://github.com/dannyportfolio/WMS-Laravel-Rust",
    githubUrl: "https://github.com/dannyportfolio/WMS-Laravel-Rust",
    summary: {
      en: "Technical foundation prototype for a single-warehouse, serial-tracked cigarette manufacturing WMS using a Next.js 16.5 Frontend & BFF → Laravel Rust 0.2.0 (Axum, Tokio, SQLx) → PostgreSQL 18 architecture. Covers core backend/BFF security boundaries and E2E wiring; inbound, outbound, serial tracking, approval, and stocktake business workflows are not yet implemented.",
      id: "Prototipe fondasi teknis untuk Sistem Manajemen Gudang (WMS) manufaktur satu gudang dengan pelacakan nomor seri pada arsitektur Next.js 16.5 Frontend & BFF → Laravel Rust 0.2.0 (Axum, Tokio, SQLx) → PostgreSQL 18. Mencakup batas keamanan backend/BFF dan integrasi E2E dasar; alur bisnis inbound, outbound, pelacakan seri, persetujuan, dan stocktake belum diimplementasikan.",
    },
    category: {
      en: "Enterprise Operations & Manufacturing",
      id: "Operasional Perusahaan & Manufaktur",
    },
    highlights: {
      en: [
        "Three-tier foundation: Next.js 16.5 BFF → Laravel Rust 0.2.0 → PostgreSQL 18 / Supabase",
        "Rust backend with Axum, Tokio, SQLx, fail-closed ApiTokenGuard, and RBAC boundary specs",
        "Correlation-ID middleware paired with Next.js BFF proxy, CSRF double-submit, and HttpOnly cookies",
        "Initial append-only audit_logs PostgreSQL migration with immutability triggers",
        "Frontend-to-backend integration verified via 8 E2E probes; business workflows remain unimplemented",
      ],
      id: [
        "Fondasi tiga lapis: Next.js 16.5 BFF → Laravel Rust 0.2.0 → PostgreSQL 18 / Supabase",
        "Backend Rust dengan Axum, Tokio, SQLx, ApiTokenGuard fail-closed, dan spesifikasi batas RBAC",
        "Middleware Correlation-ID bersama proxy BFF Next.js, proteksi CSRF, dan cookie HttpOnly",
        "Migrasi PostgreSQL awal audit_logs append-only dengan trigger imutabilitas",
        "Integrasi frontend-ke-backend terverifikasi lewat 8 probe E2E; alur bisnis belum diimplementasikan",
      ],
    },
    technologies: [
      "Rust",
      "Laravel Rust 0.2.0",
      "Axum",
      "Tokio",
      "SQLx",
      "Next.js 16.5",
      "React 19.3",
      "TypeScript 5.9",
      "PostgreSQL 18",
      "Supabase",
    ],
    problem: {
      en: "Serial-tracked manufacturing warehouse operations require strict trust boundaries, trace correlation across services, and immutable auditability before domain inventory movements can be safely built. Without a verified frontend-to-backend security boundary and append-only database foundation, subsequent inbound, outbound, and stocktake workflows risk unauthenticated exposure or inconsistent operational logs.",
      id: "Operasional gudang manufaktur dengan pelacakan nomor seri membutuhkan batas kepercayaan yang ketat, korelasi jejak lintas layanan, serta auditabilitas immutable sebelum pergerakan stok domain dibangun. Tanpa batas keamanan frontend-ke-backend dan fondasi database append-only yang terverifikasi, alur inbound, outbound, dan stocktake berisiko mengalami celah autentikasi atau log operasional yang tidak konsisten.",
    },
    challenge: {
      en: "Establishing a clean security and observability boundary between a Next.js App Router Backend-for-Frontend (BFF) and a unified Laravel Rust API server before finalizing domain business rules, while keeping health/readiness probes fail-closed when the PostgreSQL 18 service is unavailable and enforcing strict path/CSRF validation on proxied mutations.",
      id: "Membangun batas keamanan dan observabilitas yang bersih antara Backend-for-Frontend (BFF) Next.js App Router dan server API Laravel Rust terpadu sebelum aturan bisnis domain difinalisasi, sembari memastikan probe kesiapan tetap fail-closed saat layanan PostgreSQL 18 belum aktif dan menerapkan validasi jalur serta CSRF yang ketat pada mutasi terproksi.",
    },
    architecture: {
      en: "Technical foundation prototype structured as Next.js 16.5 Frontend & BFF → Laravel Rust 0.2.0 Backend → PostgreSQL 18 (local) / Supabase PostgreSQL (target production). The Next.js BFF exposes CSRF issuance (/api/auth/csrf), health probes (/api/health/live, /api/health/ready), and an allowlisted server-to-server proxy (/api/proxy/v1/*) forwarding requests with sanitized X-Correlation-ID headers to the Axum/Tokio/SQLx backend. Scope status: foundation middleware, guards, initial audit_logs migration, and BFF wiring are implemented; inbound, outbound, serial tracking, approval, and stocktake workflows remain unimplemented pending domain rule sign-off.",
      id: "Prototipe fondasi teknis dengan struktur Next.js 16.5 Frontend & BFF → Laravel Rust 0.2.0 Backend → PostgreSQL 18 (lokal) / Supabase PostgreSQL (target produksi). BFF Next.js menyediakan penerbitan CSRF (/api/auth/csrf), probe kesehatan (/api/health/live, /api/health/ready), dan proxy server-to-server berbatas allowlist (/api/proxy/v1/*) yang meneruskan permintaan dengan header X-Correlation-ID tersanitasi ke backend Axum/Tokio/SQLx. Status cakupan: middleware fondasi, guard, migrasi awal audit_logs, dan jalur BFF sudah terimplementasi; alur bisnis inbound, outbound, pelacakan seri, persetujuan, dan stocktake belum diimplementasikan.",
    },
    contributions: {
      en: [
        "Built the Laravel Rust 0.2.0 backend foundation with Axum routing, Tokio async runtime, SQLx database integration, correlation_id middleware across normal and error responses, and fail-closed ApiTokenGuard and session Authenticate boundaries for future RBAC.",
        "Implemented the Next.js 16.5 BFF proxy (/api/proxy/*) enforcing /v1/* namespace allowlists, 1 MB payload caps, Origin/Referer host checks, double-submit CSRF tokens (wms_csrf), HttpOnly session cookie helpers, and sanitized X-Correlation-ID propagation.",
        "Authored the initial PostgreSQL migration (audit_logs) with composite query indexes and PL/pgSQL BEFORE UPDATE/DELETE/TRUNCATE immutability triggers, alongside explicit domain boundary specifications separating implemented foundation controls from unimplemented WMS workflows.",
      ],
      id: [
        "Membangun fondasi backend Laravel Rust 0.2.0 dengan routing Axum, runtime asinkron Tokio, integrasi database SQLx, middleware correlation_id pada respons normal maupun error, serta ApiTokenGuard fail-closed dan Authenticate sesi untuk fondasi batas RBAC.",
        "Mengimplementasikan proxy BFF Next.js 16.5 (/api/proxy/*) dengan allowlist namespace /v1/*, batas payload 1 MB, pemeriksaan Origin/Referer, token CSRF double-submit (wms_csrf), konfigurasi cookie HttpOnly, serta propagasi X-Correlation-ID tersanitasi.",
        "Menyusun migrasi PostgreSQL awal (audit_logs) lengkap dengan indeks komposit dan trigger imutabilitas PL/pgSQL BEFORE UPDATE/DELETE/TRUNCATE, disertai spesifikasi batas domain yang memisahkan kontrol fondasi terimplementasi dari alur kerja WMS yang masih tertunda.",
      ],
    },
    reliability: {
      en: "Implemented controls are verified through 6 passing stateless Laravel Rust tests (cargo fmt, clippy -D warnings), frontend TypeScript/ESLint/Node BFF unit tests, a clean Next.js webpack build, and 8 passing live E2E probes connecting Next.js BFF to the Laravel Rust backend. As documented in the repository, this remains an early foundation prototype: 3 PostgreSQL-dependent Rust integration tests remain pending local PostgreSQL 18 service configuration, and inventory business workflows (inbound, outbound, serial tracking, approvals, stocktake) are not yet built.",
      id: "Kontrol yang telah diimplementasikan diverifikasi melalui 6 tes stateless Laravel Rust yang lolos (cargo fmt, clippy -D warnings), uji TypeScript/ESLint/unit BFF Node.js pada frontend, build webpack Next.js yang bersih, serta 8 probe integrasi E2E langsung antara BFF Next.js dan backend Laravel Rust. Sesuai dokumentasi repositori, proyek ini adalah prototipe fondasi awal: 3 tes integrasi Rust yang bergantung pada PostgreSQL masih tertunda konfigurasi layanan PostgreSQL 18 lokal, dan alur bisnis inventaris (inbound, outbound, pelacakan seri, persetujuan, stocktake) belum dibangun.",
    },
    implementation: {
      en: [
        "Correlation-ID middleware in Rust validating alphanumeric/UUID tokens up to 128 bytes paired with Next.js BFF UUID fallback sanitization.",
        "Health (/up, /api/health/live) and PostgreSQL readiness (/api/health/ready) endpoints returning recoverable 503 diagnostics when DB connectivity is absent.",
        "Strict double-submit CSRF cookie (wms_csrf, SameSite=Lax, constant-time comparison) and strict /v1/* BFF proxy path allowlist blocking internal route probing.",
      ],
      id: [
        "Middleware Correlation-ID di Rust yang memvalidasi token alfanumerik/UUID hingga 128 byte, dipadukan sanitasi fallback UUID pada BFF Next.js.",
        "Endpoint kesehatan (/up, /api/health/live) dan kesiapan PostgreSQL (/api/health/ready) yang mengembalikan diagnostik 503 recoverable saat koneksi DB belum tersedia.",
        "Cookie CSRF double-submit ketat (wms_csrf, SameSite=Lax, perbandingan waktu konstan) serta allowlist jalur proxy BFF /v1/* untuk memblokir probing endpoint internal.",
      ],
    },
    caseStudy: true,
    isNew: true,
    architectureSteps: [
      {
        id: "wms-browser-csrf",
        label: {
          en: "Next.js 16.5 UI & CSRF Issuance",
          id: "UI Next.js 16.5 & Penerbitan CSRF",
        },
        description: {
          en: "The App Router diagnostics UI requests a 256-bit CSRF token from /api/auth/csrf (SameSite=Lax, no-store) and prepares HttpOnly-backed session boundaries.",
          id: "UI diagnostik App Router meminta token CSRF 256-bit dari /api/auth/csrf (SameSite=Lax, no-store) dan menyiapkan batas sesi berbasis cookie HttpOnly.",
        },
      },
      {
        id: "wms-bff-proxy-guard",
        label: {
          en: "BFF Security Proxy (/api/proxy/*)",
          id: "Proxy Keamanan BFF (/api/proxy/*)",
        },
        description: {
          en: "Validates Host, Origin/Referer, double-submit CSRF tokens, 1 MB payload caps, and /v1/* path allowlists while sanitizing X-Correlation-ID headers before forwarding.",
          id: "Memvalidasi Host, Origin/Referer, token CSRF double-submit, batas payload 1 MB, dan allowlist jalur /v1/* serta mensanitasi X-Correlation-ID sebelum meneruskan permintaan.",
        },
      },
      {
        id: "wms-laravel-rust-api",
        label: {
          en: "Laravel Rust Backend (Axum / Tokio)",
          id: "Backend Laravel Rust (Axum / Tokio)",
        },
        description: {
          en: "Applies correlation_id middleware, enforces CORS allowlists and fail-closed ApiTokenGuard/session auth boundaries, and evaluates /api/health/ready.",
          id: "Menerapkan middleware correlation_id, membatasi CORS serta batas autentikasi fail-closed ApiTokenGuard/sesi, dan mengevaluasi /api/health/ready.",
        },
      },
      {
        id: "wms-postgres-foundation",
        label: {
          en: "SQLx & Audit Log Schema (PG 18)",
          id: "SQLx & Skema Log Audit (PG 18)",
        },
        description: {
          en: "Targets PostgreSQL 18 / Supabase via SQLx migrations defining append-only audit_logs with immutability triggers; domain inventory tables and PG18 service runtime remain pending.",
          id: "Menargetkan PostgreSQL 18 / Supabase melalui migrasi SQLx untuk tabel audit_logs append-only dengan trigger imutabilitas; tabel domain stok dan runtime layanan PG18 masih tertunda.",
        },
      },
    ],
    resilienceScenarios: [
      {
        id: "wms-postgres-unavailable",
        stepId: "wms-postgres-foundation",
        title: {
          en: "PostgreSQL 18 Unavailable During Readiness Check",
          id: "PostgreSQL 18 Tidak Tersedia Saat Pemeriksaan Readiness",
        },
        normalExecution: {
          en: "Laravel Rust executes SELECT 1 via SQLx against PostgreSQL 18 and returns HTTP 200 ready through the Next.js /api/health/ready BFF endpoint.",
          id: "Laravel Rust menjalankan query SELECT 1 via SQLx ke PostgreSQL 18 dan mengembalikan HTTP 200 ready melalui endpoint BFF /api/health/ready.",
        },
        failureScenario: {
          en: "PostgreSQL 18 is stopped, unprovisioned locally, or temporarily unreachable when the BFF or operator checks service readiness.",
          id: "Layanan PostgreSQL 18 belum aktif, belum terkonfigurasi lokal, atau tidak terjangkau saat BFF maupun operator memeriksa kesiapan sistem.",
        },
        recoveryStrategy: {
          en: "The backend catches the SQLx error cleanly and returns HTTP 503 (recoverable: true, database: unavailable) with the preserved X-Correlation-ID instead of panicking or masking failure.",
          id: "Backend menangani error SQLx secara eksplisit dan mengembalikan HTTP 503 (recoverable: true, database: unavailable) beserta X-Correlation-ID tanpa panic atau menyamarkan kegagalan.",
        },
      },
      {
        id: "wms-bff-csrf-and-path-probe",
        stepId: "wms-bff-proxy-guard",
        title: {
          en: "Unauthorized Mutation or Internal Route Probe",
          id: "Mutasi Tanpa CSRF atau Probing Jalur Internal",
        },
        normalExecution: {
          en: "Allowed /api/proxy/v1/* calls with matching Origin and timing-safe CSRF token pass through the BFF to the Axum backend.",
          id: "Permintaan /api/proxy/v1/* yang sah dengan Origin sesuai dan token CSRF terverifikasi timing-safe diteruskan BFF ke backend Axum.",
        },
        failureScenario: {
          en: "A client submits a state-changing POST without matching CSRF/Origin headers or probes non-/v1 internal endpoints such as /api/proxy/health/ready.",
          id: "Klien mengirim POST pengubah state tanpa header CSRF/Origin yang cocok atau mencoba mengakses endpoint internal non-/v1 seperti /api/proxy/health/ready.",
        },
        recoveryStrategy: {
          en: "The BFF fails closed at the perimeter—returning 403 CSRF_VALIDATION_FAILED or 400 INVALID_PROXY_PATH with a sanitized correlation ID before touching Rust upstream.",
          id: "BFF menolak permintaan di perimeter dengan status 403 CSRF_VALIDATION_FAILED atau 400 INVALID_PROXY_PATH beserta ID korelasi tersanitasi sebelum menyentuh backend Rust.",
        },
      },
    ],
  },
  {
    slug: "chainflow",
    name: "ChainFlow: Distributed EVM Transaction Orchestration Engine",
    domain: "github.com/dannyportfolio/Chainflow-Blockchain-Engine",
    url: "https://github.com/dannyportfolio/Chainflow-Blockchain-Engine",
    githubUrl: "https://github.com/dannyportfolio/Chainflow-Blockchain-Engine",
    summary: {
      en: "A fault-tolerant, event-driven Go 1.27 orchestration engine for accepting, scheduling, signing, broadcasting, retrying, and reconciling EVM blockchain transactions with durable PostgreSQL 17 state, NATS JetStream work queues, and multi-provider RPC failover.",
      id: "Engine orkestrasi transaksi blockchain EVM berbasis Go 1.27 yang fault-tolerant dan event-driven untuk menerima, menjadwalkan, menandatangani, menyiarkan, mencoba ulang, serta merekonsiliasi transaksi dengan persistensi PostgreSQL 17, antrean NATS JetStream, dan failover RPC multi-provider.",
    },
    category: {
      en: "Distributed Systems & Blockchain Infrastructure",
      id: "Sistem Terdistribusi & Infrastruktur Blockchain",
    },
    highlights: {
      en: [
        "Two-level IntentStatus & ExecutionStatus state machines with fencing leases",
        "Transactional Outbox in PostgreSQL 17 relayed to NATS JetStream work queues",
        "DB-coordinated nonce allocation preventing gaps and duplicate broadcasts",
        "EIP-1559 isolated signing, 15% RBF fee bumping, and timeout reconciliation",
        "Multi-provider RPC circuit-breaker failover and chain reorg verification",
      ],
      id: [
        "State machine dua tingkat IntentStatus & ExecutionStatus dengan fencing lease",
        "Transactional Outbox di PostgreSQL 17 menuju work queue NATS JetStream",
        "Alokasi nonce terkoordinasi DB untuk mencegah celah nonce dan siaran ganda",
        "Isolasi penandatanganan EIP-1559, RBF fee bump 15%, dan rekonsiliasi timeout",
        "Failover RPC multi-provider dengan circuit breaker serta verifikasi chain reorg",
      ],
    },
    technologies: [
      "Go 1.27",
      "go-ethereum",
      "PostgreSQL 17",
      "NATS JetStream",
      "EIP-1559",
      "Prometheus",
      "OpenTelemetry",
      "Docker",
    ],
    problem: {
      en: "Broadcasting EVM blockchain transactions at production scale fails when services rely on in-memory nonce mutexes, fire-and-forget RPC calls, or flat status enums. Worker crashes mid-broadcast, ambiguous RPC timeouts, underpriced mempool stalls, and chain reorganizations easily cause stuck nonces, duplicate transactions, or lost auditability.",
      id: "Penyiaran transaksi blockchain EVM pada skala produksi rentan bermasalah jika hanya mengandalkan mutex nonce di memori, pemanggilan RPC tanpa rekonsiliasi, atau enum status tunggal. Crash worker saat broadcast, timeout RPC yang ambigu, transaksi macet di mempool, dan chain reorganization dapat memicu celah nonce, transaksi ganda, atau hilangnya jejak audit.",
    },
    challenge: {
      en: "Coordinating strict per-wallet sequential nonces across distributed worker replicas without holding database locks during network RPC calls, recovering safely from ambiguous broadcast timeouts without allocating duplicate nonces, and detecting chain reorgs or external nonce consumption before declaring finality.",
      id: "Mengorkestrasi nonce sekuensial per wallet di banyak replika worker tanpa menahan kunci database selama panggilan RPC jaringan, memulihkan timeout broadcast ambigu tanpa mengalokasikan nonce baru, serta mendeteksi chain reorg atau pemakaian nonce eksternal sebelum menetapkan finalitas.",
    },
    architecture: {
      en: "Clean-boundary Go workspace split into four role binaries (api, orchestrator, tx-worker, confirmation-worker) with zero infrastructure imports inside internal/domain. The HTTP ingress persists transaction_intents and outbox_events atomically in PostgreSQL 17; the Outbox Relay publishes to NATS JetStream; bounded worker pools acquire 30-second fencing leases, reserve nonces, sign EIP-1559 payloads via an isolated Signer, persist raw signed transactions in PREPARED state before broadcast, and rely on a stateless DB-driven Confirmation Monitor for finality and reorg checks.",
      id: "Workspace Go berbatas arsitektur bersih yang terbagi menjadi empat biner peran (api, orchestrator, tx-worker, confirmation-worker) tanpa dependensi infrastruktur di dalam internal/domain. Ingress HTTP menyimpan transaction_intents dan outbox_events secara atomik di PostgreSQL 17; Outbox Relay menerbitkan pesan ke NATS JetStream; worker pool berbatas mengambil fencing lease 30 detik, mereservasi nonce, menandatangani payload EIP-1559 lewat Signer terisolasi, menyimpan transaksi bertanda tangan pada status PREPARED sebelum broadcast, serta mengandalkan Confirmation Monitor berbasis DB untuk finalitas dan deteksi reorg.",
    },
    contributions: {
      en: [
        "Engineered two-level IntentStatus and ExecutionStatus state machines with optimistic version fencing, immutable transaction_state_events logs, and numeric(78,0) uint256 PostgreSQL storage.",
        "Built the Transactional Outbox relay, NATS JetStream pull-based worker pool, expired-lease sweeper, and TxProcessor supporting 15% Replace-By-Fee (RBF) bumping on the original nonce.",
        "Implemented a priority-ordered EVM RPC Router with per-provider ProviderGuard circuit breakers, cross-provider block hash verification against reorgs, and an isolated DevSigner enforcing fee caps and mainnet chain-ID guards.",
      ],
      id: [
        "Merancang state machine dua tingkat IntentStatus dan ExecutionStatus dengan optimistic version fencing, log audit transaction_state_events yang immutable, dan penyimpanan uint256 numeric(78,0) di PostgreSQL.",
        "Membangun relay Transactional Outbox, worker pool berbasis pull NATS JetStream, lease sweeper, dan TxProcessor yang mendukung Replace-By-Fee (RBF) 15% pada nonce yang sama.",
        "Mengimplementasikan EVM RPC Router terprioritas dengan circuit breaker ProviderGuard per provider, verifikasi silang block hash terhadap reorg, serta DevSigner terisolasi dengan batas biaya gas dan proteksi mainnet.",
      ],
    },
    reliability: {
      en: "Verified through unit and race-tested integration suites across domain state transitions, PostgreSQL repositories, JetStream messaging, RPC failover, and isolated signing, alongside simulated EVM (go-ethereum/ethclient/simulated) confirmation E2E tests, chaos fault-injection tests, and burst load tests with Prometheus, Loki, and Grafana observability.",
      id: "Terverifikasi melalui unit test dan uji integrasi dengan race detector pada transisi state domain, repositori PostgreSQL, messaging JetStream, failover RPC, dan signer terisolasi, dilengkapi uji E2E konfirmasi pada EVM tersimulasi (go-ethereum/ethclient/simulated), uji chaos fault-injection, dan uji beban burst dengan observabilitas Prometheus, Loki, serta Grafana.",
    },
    implementation: {
      en: [
        "HTTP API with strict JSON decoding (64 KB cap), mandatory Idempotency-Key headers, per-tenant API key and sender-address authorization, and token-bucket rate limiting.",
        "PostgreSQL 17 schema using partial indexes for unpublished outbox rows, active leases, retries, and active confirmation scans.",
        "Pre-broadcast PREPARED checkpoint persisting tx_hash and raw_signed_tx so crash recovery reconciles on-chain status before re-broadcasting.",
      ],
      id: [
        "HTTP API dengan decoding JSON ketat (batas 64 KB), header wajib Idempotency-Key, otorisasi API key serta alamat pengirim per tenant, dan rate limiting.",
        "Skema PostgreSQL 17 dengan partial index untuk baris outbox yang belum terbit, lease aktif, antrean retry, dan pemindaian konfirmasi aktif.",
        "Checkpoint PREPARED sebelum broadcast yang menyimpan tx_hash dan raw_signed_tx agar pemulihan crash merekonsiliasi status on-chain sebelum mengirim ulang.",
      ],
    },
    caseStudy: true,
    architectureSteps: [
      {
        id: "api-idempotency-ingress",
        label: {
          en: "Idempotent API Ingress",
          id: "Ingress API Idempoten",
        },
        description: {
          en: "Validates API keys, sender permissions, rate limits, and Idempotency-Key headers, then commits intent and outbox_event atomically in PostgreSQL 17.",
          id: "Memvalidasi API key, izin pengirim, rate limit, dan header Idempotency-Key, lalu menyimpan intent dan outbox_event secara atomik di PostgreSQL 17.",
        },
      },
      {
        id: "outbox-jetstream-relay",
        label: {
          en: "Transactional Outbox & JetStream",
          id: "Transactional Outbox & JetStream",
        },
        description: {
          en: "Polls unpublished outbox rows and dispatches deduplicated tx.dispatch events into NATS JetStream work queues while a sweeper reclaims expired leases.",
          id: "Mengambil baris outbox yang belum terbit dan mengirim event tx.dispatch terdeduplikasi ke NATS JetStream sementara sweeper memulihkan lease kedaluwarsa.",
        },
      },
      {
        id: "nonce-isolated-signer",
        label: {
          en: "Nonce Reservation & Isolated Signer",
          id: "Reservasi Nonce & Signer Terisolasi",
        },
        description: {
          en: "TxProcessor acquires a fencing lease, reserves sequential wallet nonces in PostgreSQL, signs EIP-1559 payloads within fee caps, and persists PREPARED raw_signed_tx.",
          id: "TxProcessor mengambil fencing lease, mereservasi nonce wallet sekuensial di PostgreSQL, menandatangani payload EIP-1559 sesuai batas biaya, dan menyimpan raw_signed_tx pada status PREPARED.",
        },
      },
      {
        id: "rpc-failover-router",
        label: {
          en: "Multi-Provider RPC Router",
          id: "Router RPC Multi-Provider",
        },
        description: {
          en: "Broadcasts signed transactions through ProviderGuard circuit breakers and reconciles ambiguous timeouts via TransactionByHash before any retry.",
          id: "Menyiarkan transaksi bertanda tangan melalui circuit breaker ProviderGuard dan merekonsiliasi timeout ambigu lewat TransactionByHash sebelum mencoba ulang.",
        },
      },
      {
        id: "confirmation-reorg-monitor",
        label: {
          en: "Confirmation & Reorg Monitor",
          id: "Monitor Konfirmasi & Reorg",
        },
        description: {
          en: "Polls BROADCASTED and CONFIRMING executions, cross-checks block hashes against reorgs, triggers 15% RBF retries when stale, and finalizes settled intents.",
          id: "Memantau eksekusi BROADCASTED dan CONFIRMING, memeriksa silang block hash terhadap reorg, memicu retry RBF 15% saat macet, dan memfinalisasi intent.",
        },
      },
    ],
    resilienceScenarios: [
      {
        id: "chainflow-ambiguous-timeout",
        stepId: "rpc-failover-router",
        title: {
          en: "Ambiguous RPC Broadcast Timeout",
          id: "Timeout Broadcast RPC yang Ambigu",
        },
        normalExecution: {
          en: "TxProcessor persists the signed payload in PREPARED state, broadcasts via the priority RPC provider, and advances the execution to BROADCASTED.",
          id: "TxProcessor menyimpan payload bertanda tangan pada status PREPARED, mengirim via provider RPC utama, dan memajukan status ke BROADCASTED.",
        },
        failureScenario: {
          en: "A worker crashes mid-broadcast or an RPC node drops the connection after accepting the transaction, leaving broadcast status uncertain.",
          id: "Worker crash di tengah broadcast atau node RPC memutus koneksi setelah menerima transaksi sehingga status siaran tidak pasti.",
        },
        recoveryStrategy: {
          en: "Before allocating a new nonce or rebroadcasting, recovery checks the persisted tx_hash via TransactionByHash and ProviderGuard failover, reconciling on-chain state first.",
          id: "Sebelum mengalokasikan nonce baru atau mengirim ulang, pemulihan memeriksa tx_hash tersimpan via TransactionByHash dan failover ProviderGuard untuk rekonsiliasi on-chain.",
        },
      },
      {
        id: "chainflow-stale-mempool-reorg",
        stepId: "confirmation-reorg-monitor",
        title: {
          en: "Stale Mempool & Chain Reorganization",
          id: "Mempool Macet & Chain Reorganization",
        },
        normalExecution: {
          en: "Confirmation Monitor tracks block depth across RPC providers and transitions settled executions to FINALIZED.",
          id: "Confirmation Monitor memantau kedalaman blok lintas provider RPC dan menandai eksekusi yang tuntas sebagai FINALIZED.",
        },
        failureScenario: {
          en: "Gas spikes stall an underpriced transaction in the mempool, or a shallow chain reorg invalidates a previously observed block hash.",
          id: "Lonjakan biaya gas membuat transaksi tertahan di mempool, atau chain reorg membatalkan block hash yang sempat tercatat.",
        },
        recoveryStrategy: {
          en: "The monitor cross-checks block hashes across providers to detect reorgs and triggers a 15% Replace-By-Fee (RBF) bump on the original nonce without creating gaps.",
          id: "Monitor memverifikasi silang block hash lintas provider untuk mendeteksi reorg dan memicu kenaikan biaya RBF 15% pada nonce awal tanpa celah nonce.",
        },
      },
    ],
  },
  {
    slug: "lendloop",
    name: "LendLoop — Neighborhood Tool-Lending Platform",
    domain: "github.com/dannyportfolio/lendloop",
    url: "https://github.com/dannyportfolio/lendloop",
    githubUrl: "https://github.com/dannyportfolio/lendloop",
    summary: {
      en: "A neighborhood tool-lending platform built with Next.js, Clerk, Convex, and n8n. LendLoop supports public tool discovery, authenticated borrowing workflows, server-side role-based authorization, and resilient event-driven automation for notifications and overdue reminders.",
      id: "Platform peminjaman alat berbasis komunitas yang dibangun menggunakan Next.js, Clerk, Convex, dan n8n. LendLoop mendukung penelusuran katalog alat publik, alur peminjaman terautentikasi, otorisasi berbasis peran di server, serta otomasi event-driven yang andal untuk notifikasi dan pengingat keterlambatan.",
    },
    category: {
      en: "Full-Stack Platform & Workflow Automation",
      id: "Platform Full-Stack & Otomasi Workflow",
    },
    highlights: {
      en: [
        "Zero-trust server-side RBAC in Convex mutations",
        "Transactional Outbox pattern preventing dual writes",
        "Signed HMAC SHA-256 webhooks with replay prevention",
        "Idempotent overdue reminders via compound keys",
        "Live automation delivery status for users and admins",
      ],
      id: [
        "RBAC server-side zero-trust pada mutasi Convex",
        "Pola Transactional Outbox mencegah inkonsistensi dual write",
        "Webhook bertanda tangan HMAC SHA-256 tahan replay attack",
        "Pengingat keterlambatan idempoten dengan compound key",
        "Visibilitas status pengiriman otomasi waktu nyata untuk user dan admin",
      ],
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Clerk",
      "Convex",
      "n8n",
      "Docker",
      "Vitest",
      "Playwright",
    ],
    problem: {
      en: "Homeowners and makers frequently purchase costly specialty tools that remain idle for long stretches, while neighbors lack affordable access. Existing sharing models suffer from lack of trust, unverified inventory, manual scheduling coordination, and missing accountability for loan returns.",
      id: "Pemilik rumah dan praktisi kreatif kerap membeli perkakas khusus berbiaya tinggi yang jarang digunakan, sementara tetangga sekitar sulit mengaksesnya secara terjangkau. Model peminjaman konvensional terkendala ketiadaan rasa percaya, inventaris yang belum terverifikasi, koordinasi jadwal manual, dan lemahnya akuntabilitas pengembalian barang.",
    },
    challenge: {
      en: "Enforcing strict zero-trust authorization where client-supplied user identifiers are never accepted, guaranteeing atomic outbox event dispatch without dual-write discrepancies, and securing asynchronous n8n automation pipelines against replay attacks while preserving idempotency across scheduled reminder cron jobs.",
      id: "Menegakkan otorisasi zero-trust yang tidak pernah mempercayai identifier dari sisi klien, menjamin pencatatan event outbox atomik tanpa ketidaksinkronan dual-write, serta mengamankan alur otomasi n8n dari ancaman replay attack dengan jaminan idempotensi pada penjadwalan cron reminder.",
    },
    architecture: {
      en: "Full-stack reactive architecture coupling Next.js 16 App Router with Convex ACID backend. Client interactions authenticate via Clerk JWTs, Convex server mutations enforce role and ownership checks while persisting business state and outbox events in a single transaction, and containerized n8n engines verify HMAC signatures to orchestrate notifications and idempotent write-backs.",
      id: "Arsitektur reaktif full-stack yang memadukan Next.js 16 App Router dengan backend ACID Convex. Interaksi klien diautentikasi lewat JWT Clerk, mutasi server Convex menegakkan kontrol akses dan kepemilikan sekaligus menyimpan event outbox dalam satu transaksi, dan n8n memverifikasi tanda tangan HMAC untuk mengeksekusi notifikasi serta callback idempoten.",
    },
    contributions: {
      en: [
        "Engineered zero-trust server-side RBAC guards in Convex, verifying Clerk identity tokens and enforcing role policies across listings, loans, and admin queries.",
        "Implemented the Transactional Outbox pattern and HTTP webhooks with canonical HMAC SHA-256 signatures, timestamp tolerances, and stale event recovery.",
        "Designed automated n8n workflows for borrow request notifications, daily overdue reminders with compound idempotency keys, and real-time activity status logging.",
      ],
      id: [
        "Merancang gerbang RBAC server-side zero-trust di Convex, memvalidasi token identitas Clerk, dan menegakkan aturan kepemilikan pada listing, peminjaman, dan akses admin.",
        "Mengimplementasikan pola Transactional Outbox dan webhook HTTP dengan tanda tangan kanonikal HMAC SHA-256, toleransi timestamp, dan pemulihan event tertunda.",
        "Membangun alur otomasi n8n untuk notifikasi permintaan pinjam, cron pengingat harian berbasis compound idempotency key, dan pencatatan status pengiriman real-time.",
      ],
    },
    reliability: {
      en: "System reliability is enforced through transactional database ACID boundaries, automated stale outbox recovery workers, cryptographic replay-attack mitigation, strict compound idempotency keys preventing duplicate alerts, and automated Vitest unit/integration suites along with Playwright end-to-end browser tests.",
      id: "Keandalan sistem dijamin melalui batas transaksi ACID database, worker pemulihan event outbox tertunda, mitigasi kriptografis terhadap replay attack, compound key idempoten untuk mencegah notifikasi ganda, serta pengujian otomatis Vitest unit/integrasi dan Playwright end-to-end browser.",
    },
    implementation: {
      en: [
        "Full-stack Next.js App Router and React 19 interface with public tool directory data minimization withholding private contact details.",
        "Normalized Convex reactive schema featuring secondary indexes on loan statuses, owner/borrower relations, and outbox delivery states.",
        "Multi-workflow containerized n8n orchestration including HMAC verification, daily overdue cron triggers, and secure write-back endpoints.",
      ],
      id: [
        "Antarmuka full-stack Next.js App Router dan React 19 dengan minimasi data katalog publik untuk melindungi privasi kontak pemilik perkakas.",
        "Skema reaktif Convex yang ternormalisasi dengan indeks sekunder pada status pinjaman, relasi pemilik/peminjam, dan status antrean outbox.",
        "Orkestrasi multi-workflow n8n berbasis kontainer mencakup verifikasi HMAC, pemicu cron harian pengingat, dan endpoint write-back terotentikasi.",
      ],
    },
    caseStudy: true,
    architectureSteps: [
      {
        id: "user-identity-auth",
        label: { en: "User Identity & Authentication", id: "Identitas Pengguna & Autentikasi" },
        description: {
          en: "Clerk identity verification issues cryptographic JWTs; Convex server guards validate session claims without trusting client-side parameters.",
          id: "Verifikasi identitas Clerk menerbitkan JWT kriptografis; guard Convex memvalidasi klaim sesi tanpa mempercayai parameter dari sisi klien.",
        },
      },
      {
        id: "public-discovery-catalog",
        label: { en: "Public Tool Directory", id: "Direktori Alat Publik" },
        description: {
          en: "Public catalog exposes tool name and category only, enforcing strict data minimization to protect community member privacy.",
          id: "Katalog publik hanya mengekspos nama dan kategori alat, menerapkan minimasi data ketat untuk melindungi privasi anggota komunitas.",
        },
      },
      {
        id: "convex-backend-database",
        label: { en: "Convex Application Backend", id: "Backend Aplikasi Convex" },
        description: {
          en: "ACID queries and mutations execute business logic, prevent overlapping loan reservations, and enforce server-side RBAC across entities.",
          id: "Kueri dan mutasi ACID mengeksekusi logika bisnis, mencegah konflik reservasi pinjaman, dan menegakkan RBAC di tingkat server.",
        },
      },
      {
        id: "transactional-outbox-queue",
        label: { en: "Transactional Outbox Engine", id: "Engine Transactional Outbox" },
        description: {
          en: "Records notification and reminder events in the same atomic database commit as state transitions, preventing dual-write inconsistencies.",
          id: "Mencatat event notifikasi dan pengingat dalam satu commit basis data atomik yang sama dengan perubahan status bisnis.",
        },
      },
      {
        id: "n8n-automation-worker",
        label: { en: "n8n Workflow Automation", id: "Otomasi Workflow n8n" },
        description: {
          en: "Validates signed HMAC SHA-256 payloads within a 5-minute replay window, dispatching notifications and scheduled overdue reminders.",
          id: "Memvalidasi payload bertanda tangan HMAC SHA-256 dengan jendela replay 5 menit, mengeksekusi notifikasi dan pengingat berkala.",
        },
      },
      {
        id: "idempotency-writeback-service",
        label: { en: "Idempotent Secure Write-Back", id: "Write-Back Aman & Idempoten" },
        description: {
          en: "Bearer-authenticated HTTP callback updates outbox state to SUCCEEDED and commits delivery timestamps with compound idempotency locks.",
          id: "Callback HTTP terotentikasi memperbarui status outbox menjadi SUCCEEDED dan menyimpan riwayat pengiriman dengan kunci idempotensi.",
        },
      },
    ],
    resilienceScenarios: [
      {
        id: "lendloop-dual-write",
        stepId: "transactional-outbox-queue",
        title: {
          en: "Webhook Delivery Outage After Loan Approval",
          id: "Gangguan Pengiriman Webhook Setelah Persetujuan Pinjaman",
        },
        normalExecution: {
          en: "Convex commits the loan state transition and an outbox event atomically, then dispatches an HMAC SHA-256 signed payload to n8n.",
          id: "Convex menyimpan perubahan status pinjaman dan event outbox secara atomik, lalu mengirim payload bertanda tangan HMAC SHA-256 ke n8n.",
        },
        failureScenario: {
          en: "The downstream n8n webhook or notification provider is temporarily unreachable, or a retried HTTP callback arrives more than once.",
          id: "Webhook n8n atau penyedia notifikasi sementara tidak terjangkau, atau callback HTTP dikirim ulang lebih dari sekali.",
        },
        recoveryStrategy: {
          en: "Outbox rows preserve delivery state for safe retry, HMAC signatures reject replayed requests outside the 5-minute window, and compound idempotency keys block duplicate reminders.",
          id: "Baris outbox menjaga status pengiriman untuk retry aman, tanda tangan HMAC menolak replay di luar jendela 5 menit, dan kunci idempotensi gabungan mencegah pengingat ganda.",
        },
      },
      {
        id: "lendloop-auth-tamper",
        stepId: "user-identity-auth",
        title: {
          en: "Client-Supplied Role or Ownership Tampering",
          id: "Manipulasi Peran atau Kepemilikan dari Sisi Klien",
        },
        normalExecution: {
          en: "Clerk JWT claims authenticate the session and Convex mutations check borrower/owner identity before mutating records.",
          id: "Klaim JWT Clerk mengautentikasi sesi dan mutasi Convex memverifikasi identitas peminjam/pemilik sebelum mengubah data.",
        },
        failureScenario: {
          en: "A modified client request attempts to pass another user's ID or elevated admin parameters directly in mutation payloads.",
          id: "Request klien yang dimodifikasi mencoba mengirim ID pengguna lain atau parameter peran admin di payload mutasi.",
        },
        recoveryStrategy: {
          en: "Server mutations ignore client-supplied identity fields, deriving actor permissions solely from verified Clerk session tokens and failing closed.",
          id: "Mutasi server mengabaikan field identitas dari klien, menurunkan izin aktor murni dari token sesi Clerk terverifikasi, dan menolak akses secara fail-closed.",
        },
      },
    ],
  },
  {
    slug: "opspilot",
    name: "OpsPilot — Serverless Multi-Tenant Task REST API in Go",
    domain: "github.com/dannyportfolio/OpsPilot",
    url: "https://github.com/dannyportfolio/OpsPilot",
    githubUrl: "https://github.com/dannyportfolio/OpsPilot",
    summary: {
      en: "Production-ready serverless multi-tenant task REST API built in idiomatic Go with hexagonal architecture, dual-runtime execution (HTTP server & AWS Lambda ARM64 Graviton), cryptographic JWT RBAC, and automated schema migrations.",
      id: "REST API manajemen task multi-tenant serverless siap produksi dalam bahasa Go dengan arsitektur heksagonal murni, dual-runtime (HTTP server & AWS Lambda ARM64 Graviton), autentikasi JWT RBAC kriptografis, dan migrasi skema database otomatis.",
    },
    category: {
      en: "Serverless & Cloud Architecture",
      id: "Serverless & Arsitektur Cloud",
    },
    highlights: {
      en: [
        "Dual-runtime (HTTP server & AWS Lambda Graviton)",
        "Strict Hexagonal / Clean Architecture",
        "Multi-tenant isolation & granular RBAC",
        "Cryptographic JWT authentication & revocation",
        "Automated lexical SQL migration engine",
      ],
      id: [
        "Dual-runtime (HTTP server & AWS Lambda Graviton)",
        "Arsitektur heksagonal murni",
        "Isolasi multi-tenant & granular RBAC",
        "Autentikasi JWT kriptografis & revokasi instan",
        "Engine migrasi SQL leksikal otomatis",
      ],
    },
    technologies: ["Go", "AWS Lambda", "API Gateway", "PostgreSQL", "Docker", "JWT / RBAC"],
    problem: {
      en: "Engineering a high-throughput, low-latency multi-tenant task management backend capable of running seamlessly both as a long-running containerized HTTP service and as an ephemeral AWS Lambda serverless function without duplicating domain logic.",
      id: "Membangun backend manajemen task multi-tenant berlatensi rendah yang mampu berjalan mulus baik sebagai service HTTP kontainer maupun fungsi serverless AWS Lambda tanpa menduplikasi logika domain bisnis.",
    },
    challenge: {
      en: "Enforcing absolute multi-tenant boundary isolation across repository adapters, managing database connection pooling under AWS Lambda burst concurrency, and achieving sub-15ms cold start initialization on 64-bit ARM Graviton.",
      id: "Menjamin isolasi batas multi-tenant tanpa risiko kebocoran data, mengelola connection pool database saat lonjakan konkurensi AWS Lambda, dan menjaga latensi cold start di bawah 15ms pada arsitektur 64-bit ARM Graviton.",
    },
    architecture: {
      en: "Hexagonal clean architecture isolating pure domain ports from HTTP transport and persistence adapters, featuring a custom lexical SQL migration engine, token revocation cache, and zero-allocation API Gateway v2 event proxying.",
      id: "Arsitektur heksagonal bersih yang memisahkan domain inti dari adapter transport HTTP dan database PostgreSQL, dilengkapi engine migrasi SQL leksikal terintegrasi, registri pencabutan token instan, dan proxy event API Gateway v2 efisien.",
    },
    contributions: {
      en: [
        "Architected pure Go domain interfaces and application services for multi-tenant task lifecycle and authentication.",
        "Engineered dual-runtime bootstrap adapters for standalone net/http servers and AWS Lambda Graviton execution.",
        "Implemented strict cryptographic JWT verification, sliding-window rate limiting, and defensive thread-safe in-memory fallback repositories.",
      ],
      id: [
        "Merancang antarmuka domain Go murni dan application services untuk siklus hidup task dan autentikasi multi-tenant.",
        "Mengembangkan bootstrap dual-runtime untuk standalone server net/http dan eksekusi serverless AWS Lambda Graviton.",
        "Mengimplementasikan verifikasi JWT kriptografis, pembatas laju sliding-window, dan repositori in-memory thread-safe defensif.",
      ],
    },
    reliability: {
      en: "Reliability is verified through 100% test pass rate across all domain packages, table-driven race detection, transactional PostgreSQL migrations, and OpenSpec specification validation.",
      id: "Keandalan dijamin melalui 100% kelulusan test di seluruh paket domain, pengujian race condition berbasis konkurensi, migrasi database transaksional, dan validasi spesifikasi OpenSpec.",
    },
    implementation: {
      en: [
        "Pure Go standard library routing with zero external heavy web framework dependencies.",
        "Automated lexical SQL migration runner ensuring deterministic forward and backward schema evolution.",
        "AWS SAM declarative template targeting provided.al2023 on Graviton ARM64 for 20% lower cost.",
      ],
      id: [
        "Routing berbasis pustaka standar Go murni tanpa ketergantungan framework eksternal berat.",
        "Runner migrasi SQL leksikal otomatis untuk evolusi skema database yang aman dan teruji.",
        "Template deklaratif AWS SAM dengan target provided.al2023 pada Graviton ARM64 untuk efisiensi biaya 20%.",
      ],
    },
    caseStudy: true,
    architectureSteps: [
      {
        id: "client-ingress",
        label: { en: "Client API Ingress", id: "Ingress Klien API" },
        description: {
          en: "External HTTPS requests pass through Amazon API Gateway HTTP API v2 or standalone HTTP reverse proxy with TLS termination.",
          id: "Request HTTPS masuk melalui API Gateway HTTP API v2 atau reverse proxy HTTP dengan terminasi TLS.",
        },
      },
      {
        id: "jwt-rbac-guard",
        label: { en: "JWT & RBAC Security Gate", id: "Gerbang Keamanan JWT & RBAC" },
        description: {
          en: "Cryptographic HS256 verification, sliding-window IP rate limiting, and role-based access validation before touching domain handlers.",
          id: "Verifikasi kriptografis token HS256, pembatasan laju IP, dan otorisasi peran pengguna sebelum menyentuh handler domain.",
        },
      },
      {
        id: "hexagonal-domain",
        label: { en: "Hexagonal Business Core", id: "Inti Bisnis Heksagonal" },
        description: {
          en: "Domain task and auth services process business constraints with zero coupling to transport or storage mechanisms.",
          id: "Layanan domain task dan autentikasi mengeksekusi aturan bisnis tanpa ketergantungan pada layer transport atau database.",
        },
      },
      {
        id: "dual-persistence",
        label: { en: "Tenant-Isolated Persistence", id: "Persistensi Terisolasi Multi-Tenant" },
        description: {
          en: "Executes parameterized PostgreSQL queries scoped strictly by tenant_id, with in-memory thread-safe fallback for local development.",
          id: "Mengeksekusi kueri PostgreSQL berparameter dengan pembatasan tenant_id ketat, didukung repositori in-memory untuk dev lokal.",
        },
      },
      {
        id: "serverless-response",
        label: { en: "Standardized Response Marshalling", id: "Format Respons Terstandarisasi" },
        description: {
          en: "Returns deterministic JSON envelopes and maps internal domain errors to RFC-compliant HTTP status codes in under 15ms.",
          id: "Mengembalikan envelope respons JSON terstandarisasi dan memetakan error domain ke status HTTP dalam waktu <15ms.",
        },
      },
    ],
    resilienceScenarios: [
      {
        id: "opspilot-tenant-boundary",
        stepId: "jwt-rbac-guard",
        title: {
          en: "Cross-Tenant Request & Token Revocation",
          id: "Akses Lintas Tenant & Pencabutan Token",
        },
        normalExecution: {
          en: "API Gateway routes HTTPS traffic to the Go handler, which verifies HS256 JWT claims and binds tenant context for downstream queries.",
          id: "API Gateway meneruskan trafik HTTPS ke handler Go yang memverifikasi klaim JWT HS256 dan mengikat konteks tenant untuk kueri.",
        },
        failureScenario: {
          en: "A caller presents a revoked token, supplies a forged tenant_id in the request body, or floods endpoints from a single IP.",
          id: "Pemanggil mengirim token yang sudah dicabut, memalsukan tenant_id di body request, atau membanjiri endpoint dari satu IP.",
        },
        recoveryStrategy: {
          en: "Middleware checks token revocation and sliding-window IP rate limits at ingress while PostgreSQL repositories scope every SQL query strictly by verified JWT tenant claims.",
          id: "Middleware memeriksa pencabutan token dan rate limit IP di ingress sementara repositori PostgreSQL membatasi setiap kueri SQL berdasarkan klaim tenant JWT.",
        },
      },
      {
        id: "opspilot-lambda-connections",
        stepId: "dual-persistence",
        title: {
          en: "Ephemeral Lambda Connection Exhaustion",
          id: "Kejenuhan Koneksi Database pada Lambda Ephemeral",
        },
        normalExecution: {
          en: "The shared http.Handler tree runs identically inside a containerized server or ARM64 AWS Lambda runtime using a bounded connection pool.",
          id: "Pohon http.Handler yang sama berjalan identik di server kontainer maupun runtime AWS Lambda ARM64 dengan pool koneksi terukur.",
        },
        failureScenario: {
          en: "Concurrent serverless cold starts spike PostgreSQL connections beyond safe limits or fail startup if schema migrations lag.",
          id: "Lonjakan cold start serverless membuka terlalu banyak koneksi PostgreSQL atau mengalami ketidaksesuaian skema.",
        },
        recoveryStrategy: {
          en: "Lambda invocations enforce capped connection pools alongside versioned up/down SQL migrations and thread-safe in-memory repository adapters for isolated testing.",
          id: "Eksekusi Lambda membatasi ukuran pool koneksi disertai migrasi SQL berversi dan adapter repositori in-memory untuk pengujian terisolasi.",
        },
      },
    ],
  },
  {
    slug: "idx-trading-assistant",
    name: "IDX LQ45 Trading Assistant — Quantitative Market Analysis Pipeline",
    domain: "github.com/dannyportfolio/masket-ai-asisstant",
    url: "https://github.com/dannyportfolio/masket-ai-asisstant",
    githubUrl: "https://github.com/dannyportfolio/masket-ai-asisstant",
    summary: {
      en: "An audit-ready, batch-oriented quantitative market analysis pipeline for the Indonesian Stock Market (IDX LQ45). Ingests daily OHLCV data through a prioritized multi-provider fallback registry, executes automated data-quality validation, evaluates benchmark IHSG macro regimes, and computes Wyckoff VPA and Chaikin Money Flow indicators to produce verifiable watchlist analytics without fabricated price signals.",
      id: "Pipeline analisis pasar kuantitatif berbasis batch dan siap audit untuk Bursa Efek Indonesia (IDX LQ45). Mengonsumsi data OHLCV harian melalui registri fallback multi-provider terprioritasi, menjalankan validasi kualitas data otomatis, mengevaluasi rezim makro indeks IHSG, serta menghitung indikator Wyckoff VPA dan Chaikin Money Flow guna menghasilkan analitik watchlist terverifikasi tanpa fabrikasi sinyal harga.",
    },
    category: {
      en: "Financial Technology & Quantitative Analysis",
      id: "Teknologi Finansial & Analisis Kuantitatif",
    },
    highlights: {
      en: [
        "Multi-provider data ingestion with fallback (IDX licensed drop → EODHD → Yahoo Finance)",
        "Automated data-quality gate detecting missing candles, zero volume, and calendar gaps",
        "IHSG benchmark market-regime circuit breaker to establish macro trade permissions",
        "Dual technical analytics engine: pinned Fincept technicals with native indicator fallback",
        "Multi-source financial news aggregation (CNBC Indonesia, IDX, Bloomberg, Yahoo Finance)",
        "Auditable artifact exports: watchlist CSV, trade plans, and structured AI market context JSON",
      ],
      id: [
        "Ingest data multi-provider dengan fallback (file drop IDX resmi → EODHD → Yahoo Finance)",
        "Validasi kualitas data otomatis mendeteksi candle hilang, volume nol, dan celah kalender",
        "Circuit breaker rezim pasar IHSG acuan untuk menentukan izin eksekusi makro",
        "Engine analitik teknikal ganda: modul Fincept terpin dengan fallback indikator native",
        "Agregasi berita finansial multi-sumber (CNBC Indonesia, IDX, Bloomberg, Yahoo Finance)",
        "Ekspor artefak siap audit: watchlist CSV, trade plan terstruktur, dan berkas JSON konteks AI",
      ],
    },
    technologies: ["Python", "pandas", "NumPy", "yfinance", "ta", "Fincept Engine", "pytest"],
    problem: {
      en: "Indonesian stock market analysis tools frequently rely on unverified retail indicators and fragile single-provider scrapers that fail silently on data anomalies like zero-volume sessions, split anomalies, or missing candles. Furthermore, retail tools often generate speculative trade signals without evaluating overarching IHSG benchmark regimes or validating multi-source news corroboration.",
      id: "Alat analisis pasar saham Indonesia kerap bergantung pada indikator ritel yang tidak terverifikasi dan scraping single-provider yang rentan terhadap anomali data seperti volume nol, lonjakan harga palsu, atau candle hilang. Selain itu, sistem ritel sering memicu sinyal spekulatif tanpa mengevaluasi rezim makro IHSG maupun konfirmasi berita finansial multi-sumber.",
    },
    challenge: {
      en: "Architecting a deterministic, offline-capable data pipeline that enforces strict data-quality thresholds before technical processing, integrates external quantitative indicator engines (Fincept) with seamless native fallbacks, and establishes an auditable macro circuit breaker using the IHSG (^JKSE) index to halt speculative setups during volatile market conditions.",
      id: "Merancang pipeline data offline yang deterministik dengan ambang batas kualitas data ketat sebelum pemrosesan teknikal, mengintegrasikan engine indikator eksternal (Fincept) dengan fallback native yang mulus, serta membangun circuit breaker makro berbasis indeks IHSG (^JKSE) guna membatasi setup spekulatif saat pasar volatil.",
    },
    architecture: {
      en: "Modular batch pipeline composed of four primary layers: (1) ProviderRegistry resolving licensed file drops, EODHD, and Yahoo Finance with exponential backoff and stale-cache fallback; (2) Data Quality Gate flagging data anomalies and enforcing bar thresholds; (3) Dual Technical Analytics Engine utilizing pinned Fincept modules alongside native CMF and Wyckoff VPA calculations; and (4) Context Compiler outputting standardized trade plans, market breadth metrics, and LLM-ready AI market contexts in CSV and JSON.",
      id: "Pipeline batch modular yang terbagi dalam empat lapisan utama: (1) ProviderRegistry yang menyelesaikan drop file berlisensi, EODHD, dan Yahoo Finance dengan exponential backoff dan fallback cache; (2) Data Quality Gate untuk menandai anomali data dan menegakkan batas minimum bar; (3) Engine Analitik Kuantitatif Ganda menggunakan modul Fincept terpin serta kalkulasi CMF dan Wyckoff VPA native; dan (4) Context Compiler yang mengekspor trade plan terstandarisasi, metrik market breadth, serta konteks AI siap-LLM dalam format CSV dan JSON.",
    },
    contributions: {
      en: [
        "Engineered ProviderRegistry abstraction supporting prioritized data fallback, exponential retry logic, and stale cache persistence across IDX tickers.",
        "Developed automated data quality evaluator detecting zero volume, invalid price candles, and missing date sequences without fabricating replacement data.",
        "Implemented IHSG market regime screener and composite trend scoring to act as a strict macro gate before individual stock evaluation.",
        "Integrated pinned Fincept technical analysis engine via Git submodule with seamless in-process fallback to native quantitative indicators.",
        "Constructed selected-universe LQ45 market breadth indicators and multi-source financial RSS sentiment scoring.",
      ],
      id: [
        "Merancang abstraksi ProviderRegistry yang mendukung fallback data terprioritasi, logika retry eksponensial, dan persistensi cache lokal untuk ticker IDX.",
        "Mengembangkan evaluator kualitas data otomatis yang mendeteksi volume nol, candle harga tidak valid, dan celah tanggal tanpa memalsukan data.",
        "Mengimplementasikan penyaring rezim pasar IHSG dan skor tren komposit sebagai gerbang makro ketat sebelum evaluasi saham individu.",
        "Mengintegrasikan engine analisis teknikal Fincept via Git submodule dengan fallback in-process ke indikator kuantitatif native.",
        "Membangun kalkulator market breadth semesta LQ45 dan pembobotan sentimen berita finansial multi-sumber berbasis RSS.",
      ],
    },
    reliability: {
      en: "Strict zero-hallucination data policy: data fetch failures produce explicit error flags (DATA_MISSING, DATA_INSUFFICIENT, DATA_ANOMALY, STALE_DATA, FETCH_ERROR) rather than synthetic price estimation. Tested via comprehensive pytest test suite covering CMF calculations, data-quality bounds, engine fallback behavior, market regime scoring, news parser resilience, and trade plan confidence formulas.",
      id: "Kebijakan data tanpa halusinasi ketat: kegagalan penarikan data menghasilkan status error eksplisit (DATA_MISSING, DATA_INSUFFICIENT, DATA_ANOMALY, STALE_DATA, FETCH_ERROR) tanpa estimasi harga sintetis. Keandalan diuji melalui rangkaian pytest komprehensif yang mencakup kalkulasi CMF, batas kualitas data, perilaku fallback engine, skor rezim pasar, ketahanan parser berita, dan formula keyakinan trade plan.",
    },
    implementation: {
      en: [
        "Pure Python batch pipeline executable via CLI with customizable tickers, universe scope, and lookback periods.",
        "Deterministic file-based artifact generation producing auditable CSV and JSON snapshots for each run.",
        "Automated test coverage across indicators, market data fallback adapters, and trade planning logic with zero network dependencies during testing.",
      ],
      id: [
        "Pipeline batch Python murni yang dapat dijalankan melalui CLI dengan konfigurasi ticker, semesta saham, dan periode data fleksibel.",
        "Penyimpanan artefak berbasis file deterministik yang menghasilkan snapshot laporan CSV dan JSON terstruktur pada setiap eksekusi.",
        "Cakupan unit test otomatis untuk indikator, adapter fallback data pasar, dan logika trade plan tanpa ketergantungan jaringan saat pengujian.",
      ],
    },
    caseStudy: true,
    architectureSteps: [
      {
        id: "provider-registry",
        label: { en: "Multi-Provider Ingestion", id: "Ingest Data Multi-Provider" },
        description: {
          en: "Fetches daily OHLCV from licensed vendor drops, EODHD, or Yahoo Finance with retry and stale-cache fallback.",
          id: "Mengambil data OHLCV harian dari file vendor resmi, EODHD, atau Yahoo Finance dengan retry dan fallback cache.",
        },
      },
      {
        id: "quality-gate",
        label: { en: "Data Quality & Validation Gate", id: "Gerbang Validasi & Kualitas Data" },
        description: {
          en: "Validates candle anomalies, zero-volume sessions, and date gaps, rejecting corrupted data prior to analysis.",
          id: "Memvalidasi anomali candle, sesi volume nol, dan celah kalender sebelum data diolah lebih lanjut.",
        },
      },
      {
        id: "macro-regime",
        label: { en: "IHSG Market Regime Filter", id: "Penyaring Rezim Pasar IHSG" },
        description: {
          en: "Evaluates benchmark IHSG index trend structure and Chaikin Money Flow to grant or restrict macro trading permissions.",
          id: "Mengevaluasi struktur tren indeks acuan IHSG dan Chaikin Money Flow untuk menentukan izin posisi makro.",
        },
      },
      {
        id: "analytics-engine",
        label: { en: "Dual Technical Analytics Engine", id: "Engine Analitik Teknikal Ganda" },
        description: {
          en: "Computes Fincept technicals (RSI, MACD, ADX, ATR) with automatic fallback to native CMF and Wyckoff VPA indicators.",
          id: "Menghitung indikator Fincept (RSI, MACD, ADX, ATR) dengan fallback otomatis ke CMF dan Wyckoff VPA native.",
        },
      },
      {
        id: "reporting-artifacts",
        label: { en: "Auditable Reporting & AI Context", id: "Laporan Terverifikasi & Konteks AI" },
        description: {
          en: "Generates structured watchlist CSVs, trade plans with risk-reward ratios, and standardized AI market context JSONs.",
          id: "Menghasilkan watchlist CSV terstruktur, rencana trading berimbang risiko-keuntungan, dan berkas JSON konteks AI.",
        },
      },
    ],
    resilienceScenarios: [
      {
        id: "idx-provider-failover",
        stepId: "provider-registry",
        title: {
          en: "Market Data Provider Outage & Corrupt Candles",
          id: "Gangguan Provider Data Pasar & Candle Anomali",
        },
        normalExecution: {
          en: "The provider registry ingests daily OHLCV bars in priority order, passes them through the validation gate, and computes indicators.",
          id: "Registri provider mengambil data OHLCV harian sesuai urutan prioritas, melewati gerbang validasi, dan menghitung indikator.",
        },
        failureScenario: {
          en: "An upstream vendor API times out or returns zero-volume sessions, split anomalies, or missing trading days.",
          id: "API vendor upstream mengalami timeout atau mengembalikan sesi bervolume nol, anomali split, maupun hari perdagangan yang hilang.",
        },
        recoveryStrategy: {
          en: "Multi-provider fallback switches to secondary feeds or stale-cache snapshots while the quality gate explicitly rejects malformed bars instead of fabricating prices.",
          id: "Fallback multi-provider beralih ke feed cadangan atau cache tersimpan sementara gerbang kualitas menolak bar cacat tanpa mengarang harga.",
        },
      },
      {
        id: "idx-macro-regime-gate",
        stepId: "macro-regime",
        title: {
          en: "Weak Macro Regime Suppression",
          id: "Pembatasan Sinyal saat Rezim Makro Lemah",
        },
        normalExecution: {
          en: "When the IHSG benchmark regime and Chaikin Money Flow confirm healthy participation, valid setups emit risk-reward trade plans.",
          id: "Saat rezim indeks IHSG dan Chaikin Money Flow mendukung partisipasi sehat, setup valid menghasilkan trade plan berimbang risiko.",
        },
        failureScenario: {
          en: "Individual ticker momentum triggers during a broad IHSG downtrend or when primary analytics dependencies are unavailable.",
          id: "Momentum ticker individual muncul di tengah tren turun IHSG yang luas atau saat modul analitik utama tidak tersedia.",
        },
        recoveryStrategy: {
          en: "The macro regime filter restricts aggressive trade permissions and the analytics engine falls back cleanly to native CMF and Wyckoff VPA indicators.",
          id: "Filter rezim makro membatasi izin posisi agresif dan engine analitik beralih ke indikator CMF serta Wyckoff VPA native.",
        },
      },
    ],
  },
  {
    slug: "veloura",
    name: "Veloura ERP — Fashion Manufacturing & Distribution",
    domain: "display-veloura.vercel.app",
    url: "https://display-veloura.vercel.app",
    summary: {
      en: "Modular ERP system for garment manufacturing workflow, multi-warehouse inventory tracking, procurement of raw materials, and multi-channel sales (B2B wholesale & D2C retail) for PT Veloura Yogyakarta.",
      id: "Sistem ERP modular untuk manajemen manufaktur garmen, persediaan multi-gudang, pengadaan bahan baku, dan penjualan multi-kanal (grosir B2B & ritel D2C) PT Veloura Yogyakarta.",
    },
    category: {
      en: "Fashion ERP & Supply Chain",
      id: "Fashion ERP & Rantai Pasok",
    },
    highlights: {
      en: [
        "Multi-warehouse inventory ledger",
        "Garment BOM & production SPK",
        "B2B wholesale & D2C sales FSM",
        "Atomic procurement & goods receipt",
        "Multi-role RBAC & fail-safe demo",
      ],
      id: [
        "Buku besar persediaan multi-gudang",
        "BOM garmen & SPK produksi",
        "FSM penjualan grosir B2B & ritel D2C",
        "Pengadaan atomik & penerimaan barang",
        "RBAC multi-peran & demo fail-safe",
      ],
    },
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "Tailwind CSS"],
    problem: {
      en: "Integrating the entire garment manufacturing cycle, multi-warehouse inventory ledger, raw material supply chain, and wholesale/retail sales orders into a single secure platform.",
      id: "Mengintegrasikan seluruh siklus manufaktur konveksi, buku besar persediaan multi-gudang, rantai pasok bahan baku, dan pesanan penjualan grosir/ritel dalam satu platform terpusat yang aman.",
    },
    challenge: {
      en: "Preserving consistency in an append-only multi-warehouse inventory ledger, deterministic finite state machines for production work orders (SPK) and sales, and isolated security gates for public demo mode.",
      id: "Menjaga konsistensi buku besar persediaan multi-gudang berbasis append-only, determinisme state machine pesanan dan SPK produksi, serta isolasi keamanan mode demo portofolio tanpa mengekspos basis data internal.",
    },
    architecture: {
      en: "Modular architecture powered by Next.js App Router and PostgreSQL with atomic stored transactions, append-only inventory mutations, role-based access control (RBAC), and strict isolation between local development and public portfolio demo modes.",
      id: "Arsitektur modular berbasis Next.js App Router dan PostgreSQL dengan prosedur tersimpan atomik, mutasi persediaan append-only, kontrol akses berbasis peran (RBAC), serta pemisahan tegas antara lingkungan pengembangan lokal dan mode demo portofolio publik.",
    },
    contributions: {
      en: [
        "Architected end-to-end modular ERP services, production cycle state machines, atomic multi-warehouse inventory transactions, multi-role RBAC security, and portfolio showcase isolation.",
      ],
      id: [
        "Fokus pada arsitektur sistem ERP modular end-to-end, state machine siklus produksi dan pesanan, mutasi persediaan multi-gudang atomik, kontrol akses multi-peran (RBAC), serta isolasi keamanan mode demo publik.",
      ],
    },
    reliability: {
      en: "Reliability is enforced through database-level atomic transactions, idempotency locks against double mutations, strict Zod schema validation, and automated test coverage across critical business boundaries.",
      id: "Keandalan dipastikan melalui transaksi atomik tingkat basis data, penguncian idempotensi untuk mencegah mutasi ganda, validasi skema ketat dengan Zod, dan pengujian otomatis komprehensif (unit, integrasi, dan e2e).",
    },
    implementation: {
      en: [
        "Emphasized modular separation of concerns (Inventory, Sales, Procurement, Production, QC), strict audit trailing with Western Indonesia Time (WIB) precision, and resilient workshop/warehouse UI workflows.",
      ],
      id: [
        "Mengedepankan pemisahan tanggung jawab modular (Inventory, Sales, Procurement, Production, QC), kepatuhan audit trail waktu WIB, antarmuka responsif ramah operasional bengkel/gudang, serta determinisme simulasi persona pengguna.",
      ],
    },
    caseStudy: true,
    architectureSteps: [
      {
        id: "sales-orders",
        label: { en: "Multi-Channel Sales FSM", id: "FSM Penjualan Multi-Kanal" },
        description: {
          en: "Captures B2B wholesale and D2C retail orders into deterministic state machines with credit checks and reserved stock allocations.",
          id: "Mencatat pesanan grosir B2B dan ritel D2C ke dalam state machine deterministik dengan verifikasi kredit dan alokasi stok terpesan.",
        },
      },
      {
        id: "bom-production",
        label: { en: "BOM Explosion & SPK", id: "BOM Explosion & SPK Produksi" },
        description: {
          en: "Deconstructs garment style specs into fabric/cutting BOMs and issues production work orders (SPK) with strict workshop step tracking.",
          id: "Menguraikan spesifikasi garmen menjadi BOM kain/aksesori dan menerbitkan Surat Perintah Kerja (SPK) dengan pelacakan bertahap.",
        },
      },
      {
        id: "inventory-ledger",
        label: { en: "Append-Only Inventory Ledger", id: "Buku Besar Persediaan Append-Only" },
        description: {
          en: "Executes atomic double-entry inventory transactions across central and retail warehouses with zero in-place stock overwrites.",
          id: "Mengeksekusi mutasi persediaan atomik antar gudang pusat dan toko ritel tanpa overwrite saldo langsung.",
        },
      },
      {
        id: "procurement",
        label: { en: "Procurement & Receiving", id: "Pengadaan & Penerimaan Bahan" },
        description: {
          en: "Validates purchase orders against supplier deliveries with lot-level QC verification and automatic invoice reconciliation.",
          id: "Memvalidasi pesanan pembelian terhadap pengiriman pemasok dengan verifikasi QC per lot dan rekonsiliasi faktur.",
        },
      },
      {
        id: "rbac-audit",
        label: { en: "PostgreSQL RBAC & Audit Trail", id: "RBAC PostgreSQL & Audit Trail" },
        description: {
          en: "Guarantees row-level isolation, time-stamped operation audits (WIB), and isolated mock sandboxing for display modes.",
          id: "Menjamin isolasi berbasis peran, audit trail waktu WIB, dan isolasi sandboxing aman untuk mode display publik.",
        },
      },
    ],
    resilienceScenarios: [
      {
        id: "veloura-ledger-concurrency",
        stepId: "inventory-ledger",
        title: {
          en: "Concurrent Multi-Warehouse Stock Movements",
          id: "Mutasi Stok Bersamaan Lintas Gudang",
        },
        normalExecution: {
          en: "Goods receipts, workshop transfers, and B2B allocations append signed ledger entries inside PostgreSQL transactions.",
          id: "Penerimaan barang, transfer bengkel, dan alokasi B2B menambahkan entri buku besar di dalam transaksi PostgreSQL.",
        },
        failureScenario: {
          en: "Simultaneous order allocations or partial cancellations risk race conditions and stock balance drift if balances are overwritten in place.",
          id: "Alokasi pesanan bersamaan atau pembatalan parsial berisiko menimbulkan race condition jika saldo stok ditimpa langsung.",
        },
        recoveryStrategy: {
          en: "Append-only double-entry ledger rows derive authoritative stock balances atomically and record full WIB audit trails without destructive updates.",
          id: "Buku besar double-entry append-only menurunkan saldo stok secara atomik serta menyimpan jejak audit WIB tanpa menimpa histori.",
        },
      },
      {
        id: "veloura-public-demo-isolation",
        stepId: "rbac-audit",
        title: {
          en: "Public Showcase vs. Production Data Isolation",
          id: "Isolasi Mode Showcase Publik vs. Data Produksi",
        },
        normalExecution: {
          en: "Authenticated warehouse and production roles access live company modules scoped by server-enforced RBAC.",
          id: "Peran gudang dan produksi terautentikasi mengakses modul internal sesuai batasan RBAC di server.",
        },
        failureScenario: {
          en: "Public demo visitors browse ERP workflows on Vercel where internal client records must never leak or be mutated.",
          id: "Pengunjung demo publik menjelajahi alur ERP di Vercel di mana data internal klien tidak boleh bocor atau berubah.",
        },
        recoveryStrategy: {
          en: "The public display build runs behind an isolated sandbox mode with Zod boundary validation, keeping production tenant records strictly unreachable.",
          id: "Versi display publik berjalan dalam mode sandbox terisolasi dengan validasi Zod di batas modul sehingga data produksi tetap tertutup.",
        },
      },
    ],
  },
  {
    slug: "astraops",
    name: "AstraOps — Trukindo Logistik Prima",
    domain: "display-trukindologistikprima.vercel.app",
    url: "https://display-trukindologistikprima.vercel.app",
    summary: {
      en: "Commercial B2B overland freight platform, fleet waybill tracking, and lead qualification automation for PT Trukindo Logistik Prima.",
      id: "Platform komersial logistik darat B2B, pelacakan waybill armada FTL, dan otomasi kualifikasi prospek untuk PT Trukindo Logistik Prima.",
    },
    category: {
      en: "B2B Logistics & Fleet Platform",
      id: "Platform Logistik B2B & Armada",
    },
    highlights: {
      en: [
        "B2B FTL quote flow",
        "Waybill & fleet tracking",
        "Lead lifecycle FSM",
        "Idempotent API & rate limiting",
        "Fail-closed security gate",
      ],
      id: [
        "Alur kuotasi FTL B2B",
        "Pelacakan waybill & armada",
        "FSM siklus hidup prospek",
        "API idempoten & rate limiting",
        "Gerbang keamanan fail-closed",
      ],
    },
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
    problem: {
      en: "Handling corporate B2B Full Truckload (FTL) quote inquiries, intercity fleet waybill tracking, and commercial lead qualification within a structured, resilient system.",
      id: "Menangani permintaan penawaran kargo FTL B2B, pelacakan status pengiriman antarkota, dan kualifikasi prospek korporat dalam satu sistem yang terstruktur dan aman.",
    },
    challenge: {
      en: "Isolating public self-service actions (3-step quote flow and waybill search) from internal operational tooling (lead scoring, human-in-the-loop approvals, and audit trails) with strict security barriers.",
      id: "Memisahkan jalur publik (request penawaran 3-langkah dan pelacakan waybill) dari operasional internal (scoring prospek, human-in-the-loop review, dan audit log) dengan proteksi keamanan berlapis.",
    },
    architecture: {
      en: "Dual-tier architecture combining a public commercial portal, an idempotent ingestion API with token bucket rate limiting, a PostgreSQL lead lifecycle state machine, and a fail-closed showcase gate for public presentations.",
      id: "Arsitektur dua sisi yang menggabungkan portal komersial publik, API ingestion ber-idempotency lock dan rate limiting, state machine siklus hidup prospek di PostgreSQL, serta mode showcase fail-closed untuk demonstrasi publik.",
    },
    contributions: {
      en: [
        "Engineered full-stack and backend services, multi-step FTL quote calculation engine, telematics waybill lookup endpoints, request defense gates, and fail-closed public demo sandboxing.",
      ],
      id: [
        "Fokus pada arsitektur full-stack & backend, alur kuotasi FTL multi-step, sistem pelacakan waybill telematika, proteksi endpoint (rate limit, honeypot, idempotency), serta fail-closed display gate.",
      ],
    },
    reliability: {
      en: "Guaranteed through strict Zod boundary validation, distributed idempotency keys preventing duplicate submissions, immutable append-only event logs, and complete operational separation.",
      id: "Keandalan dijaga melalui validasi skema ketat, penguncian idempotensi transaksi, audit log yang immutable, serta isolasi penuh antara mode display publik dan infrastruktur operasional.",
    },
    implementation: {
      en: [
        "Prioritized deterministic state progression, defense-in-depth middleware checks, and a responsive mobile-first experience for busy cargo logistics managers.",
      ],
      id: [
        "Mengutamakan determinisme state machine prospek, pertahanan berlapis pada middleware dan route handler, serta pengalaman responsif mobile-first untuk pengirim kargo B2B.",
      ],
    },
    caseStudy: true,
    architectureSteps: [
      {
        id: "quote-intake",
        label: { en: "3-Step FTL Quote Intake", id: "Inbound Kuotasi FTL 3-Langkah" },
        description: {
          en: "Collects origin, destination, vehicle type, and cargo tonnage with instant volume estimations and Honeypot anti-spam defense.",
          id: "Mengumpulkan asal, tujuan, jenis armada, dan tonase kargo dengan estimasi volume serta proteksi Honeypot.",
        },
      },
      {
        id: "idempotency-gate",
        label: { en: "Idempotency & Rate Limiting", id: "Gerbang Idempotensi & Rate Limit" },
        description: {
          en: "Protects intake route handlers against replay attacks, duplicate submissions, and automated query bursts.",
          id: "Melindungi endpoint dari serangan replay, pengiriman dobel, dan lonjakan request berlebih.",
        },
      },
      {
        id: "lead-lifecycle",
        label: { en: "Lead Lifecycle FSM", id: "FSM Siklus Hidup Prospek" },
        description: {
          en: "Transitions inquiries through New, Qualified, Quoted, and Booked states with automated sales SLA monitoring.",
          id: "Memproses prospek melalui status Baru, Kualifikasi, Penawaran, dan Booking dengan pemantauan SLA tim sales.",
        },
      },
      {
        id: "telematics-tracking",
        label: { en: "Waybill & Fleet Lookup", id: "Pelacakan Waybill & Armada" },
        description: {
          en: "Provides shippers real-time milestone checkpoints and delivery verification without revealing internal telematics hardware.",
          id: "Menyediakan checkpoint status pengiriman dan konfirmasi penerimaan kargo bagi pengirim secara real-time.",
        },
      },
      {
        id: "audit-storage",
        label: { en: "PostgreSQL Audit Trail", id: "Audit Trail PostgreSQL" },
        description: {
          en: "Maintains tamper-evident records of freight quotes, commercial decisions, and telematics event updates.",
          id: "Menyimpan rekaman transaksi penawaran kargo, keputusan komersial, dan riwayat event pengiriman.",
        },
      },
    ],
    resilienceScenarios: [
      {
        id: "astraops-duplicate-quotes",
        stepId: "idempotency-gate",
        title: {
          en: "Duplicate Quote Submissions & Burst Traffic",
          id: "Pengiriman Kuotasi Ganda & Lonjakan Trafik",
        },
        normalExecution: {
          en: "Shippers submit FTL quote requests through Zod-validated endpoints that create a tracked lead and initial audit event.",
          id: "Pengirim mengajukan kuotasi FTL lewat endpoint tervalidasi Zod yang membuat prospek dan event audit awal.",
        },
        failureScenario: {
          en: "Flaky mobile networks trigger retries on submission, or automated bots attempt quote-endpoint flooding.",
          id: "Jaringan seluler yang tidak stabil memicu pengiriman ulang, atau bot mencoba membanjiri endpoint kuotasi.",
        },
        recoveryStrategy: {
          en: "Idempotency keys deduplicate retried submissions while Honeypot checks and token-bucket rate limiting absorb abusive request bursts.",
          id: "Kunci idempotensi menduplikasi ulang request yang aman sementara cek Honeypot dan rate limit token-bucket menahan lonjakan trafik.",
        },
      },
      {
        id: "astraops-waybill-boundary",
        stepId: "telematics-tracking",
        title: {
          en: "Public Waybill Lookup Without Internal Exposure",
          id: "Pelacakan Waybill Publik Tanpa Eksposur Internal",
        },
        normalExecution: {
          en: "Clients query shipment checkpoints through the public portal backed by structured state transitions.",
          id: "Klien mengecek checkpoint pengiriman lewat portal publik yang didukung transisi state terstruktur.",
        },
        failureScenario: {
          en: "Public showcase visitors or unauthenticated requests attempt to reach internal fleet operations routes.",
          id: "Pengunjung showcase publik atau request tak terotentikasi mencoba mengakses rute operasional armada internal.",
        },
        recoveryStrategy: {
          en: "A fail-closed showcase gate separates public quote/waybill lookup from internal commercial state machines and audit logs.",
          id: "Gerbang showcase fail-closed memisahkan pencarian kuotasi/waybill publik dari state machine komersial dan audit log internal.",
        },
      },
    ],
  },
  {
    slug: "griya-properti",
    name: "Griya Properti v3.0: Real Estate Microservices Platform",
    domain: "github.com/dannyportfolio/property-apps",
    url: "https://github.com/dannyportfolio/property-apps",
    githubUrl: "https://github.com/dannyportfolio/property-apps",
    summary: {
      en: "A real estate platform built on NestJS 12 microservices over Redis transport with Clean Architecture, shared Zod v4 contracts, and a React 19 + Tailwind CSS v4 frontend.",
      id: "Platform properti berbasis arsitektur NestJS 12 Microservices dengan transport Redis, Clean Architecture, kontrak Zod v4 bersama, serta frontend React 19 + Tailwind CSS v4.",
    },
    category: {
      en: "Microservices & Full-Stack Architecture",
      id: "Arsitektur Microservices & Full-Stack",
    },
    highlights: {
      en: [
        "API Gateway with Helmet, Throttler rate-limiting, and cookie-based JWT auth",
        "Identity Service with refresh token rotation, reuse detection, and Google OAuth",
        "Listing Service with ReDoS-safe paginated search and IDOR ownership checks",
        "Shared Zod v4 DTO contracts and DomainError RPC interceptors across services",
        "React 19 + Vite 6 client with TanStack Query v5, Redux Toolkit, and Leaflet maps",
      ],
      id: [
        "API Gateway dengan Helmet, rate-limiting Throttler, dan autentikasi JWT berbasis cookie",
        "Identity Service dengan rotasi refresh token, deteksi reuse, dan Google OAuth",
        "Listing Service dengan pencarian terpaginasi tahan ReDoS dan pengecekan kepemilikan IDOR",
        "Kontrak DTO Zod v4 bersama serta DomainError RPC interceptor lintas layanan",
        "Klien React 19 + Vite 6 dengan TanStack Query v5, Redux Toolkit, dan peta Leaflet",
      ],
    },
    technologies: [
      "NestJS 12",
      "TypeScript",
      "Redis",
      "MongoDB",
      "Zod",
      "React 19",
      "Tailwind CSS v4",
      "TanStack Query",
      "Docker",
    ],
    problem: {
      en: "Monolithic property portals often tightly couple user authentication, listing search, and buyer lead capture, making independent scaling, strict security boundaries, and shared validation across backend and frontend difficult to maintain.",
      id: "Portal properti monolitik kerap mencampuradukkan autentikasi pengguna, pencarian listing, dan pengelolaan prospek pembeli sehingga menyulitkan skalabilitas independen, isolasi keamanan, dan konsistensi validasi antara backend dan frontend.",
    },
    challenge: {
      en: "Coordinating four decoupled NestJS services over Redis RPC while preserving end-to-end type safety, preventing refresh token replay, defending regex-based search against ReDoS, and enforcing strict IDOR ownership checks on property mutations.",
      id: "Mengorkestrasi empat layanan NestJS terpisah melalui Redis RPC dengan tetap menjaga type safety ujung-ke-ujung, mencegah replay refresh token, melindungi pencarian regex dari ReDoS, dan menegakkan kontrol kepemilikan IDOR pada mutasi properti.",
    },
    architecture: {
      en: "Monorepo workspace separating an HTTP API Gateway from three Redis-backed microservices (Identity, Listing, and Inquiry), each structured in Clean Architecture layers (domain, application, infrastructure, presentation) and backed by MongoDB 7 and shared Zod contracts.",
      id: "Monorepo workspace yang memisahkan HTTP API Gateway dari tiga microservice berbasis Redis (Identity, Listing, dan Inquiry), masing-masing disusun dengan lapisan Clean Architecture (domain, application, infrastructure, presentation) di atas MongoDB 7 dan kontrak Zod bersama.",
    },
    contributions: {
      en: [
        "Built the NestJS 12 API Gateway with Swagger (/api/docs), ZodValidationPipe, ParseObjectIdPipe, Helmet, CORS, and Throttler rate-limiting.",
        "Implemented Identity, Listing, and Inquiry microservices with refresh token reuse detection, Firebase Admin OAuth verification, lifecycle states (draft, active, under_offer, sold), and SMTP seller notifications.",
        "Developed the React 19 + Vite 6 frontend with TanStack Query v5, Redux Toolkit, React Router v7, Leaflet maps, and Vitest/Playwright test coverage.",
      ],
      id: [
        "Membangun API Gateway NestJS 12 dengan Swagger (/api/docs), ZodValidationPipe, ParseObjectIdPipe, Helmet, CORS, dan rate-limiting Throttler.",
        "Mengimplementasikan microservice Identity, Listing, dan Inquiry dengan deteksi reuse refresh token, verifikasi OAuth Firebase Admin, status siklus hidup listing (draft, active, under_offer, sold), dan notifikasi SMTP.",
        "Mengembangkan frontend React 19 + Vite 6 menggunakan TanStack Query v5, Redux Toolkit, React Router v7, peta Leaflet, serta cakupan uji Vitest dan Playwright.",
      ],
    },
    reliability: {
      en: "Enforced via shared Zod v4 boundary validation, DomainRpcInterceptor error mapping, ReDoS-safe regex escaping, Vitest unit/integration suites, Supertest gateway E2E tests, and Playwright browser verification.",
      id: "Dijamin melalui validasi batas Zod v4 bersama, pemetaan error DomainRpcInterceptor, escaping regex tahan ReDoS, rangkaian uji Vitest, uji E2E gateway dengan Supertest, dan verifikasi browser Playwright.",
    },
    implementation: {
      en: [
        "NPM workspaces monorepo (apps/* and packages/*) with shared tsconfig.base.json and Docker Compose for local MongoDB 7 and Redis 7.",
        "packages/shared and packages/nest-common centralizing DTO schemas, ObjectId validation, and Redis transport helpers.",
        "Frontend state split cleanly between server cache (TanStack Query v5) and persisted session state (Redux Toolkit + Redux Persist).",
      ],
      id: [
        "Monorepo NPM workspaces (apps/* dan packages/*) dengan tsconfig.base.json bersama serta Docker Compose untuk MongoDB 7 dan Redis 7 lokal.",
        "packages/shared dan packages/nest-common memusatkan skema DTO, validasi ObjectId, dan helper transport Redis.",
        "Pemisahan state frontend yang tegas antara cache server (TanStack Query v5) dan state sesi persisten (Redux Toolkit + Redux Persist).",
      ],
    },
    caseStudy: true,
    architectureSteps: [
      {
        id: "client-spa",
        label: { en: "React 19 + Vite Client", id: "Klien React 19 + Vite" },
        description: {
          en: "Handles property discovery on Leaflet maps, authenticated user dashboards, and optimistic UI queries via TanStack Query v5.",
          id: "Menangani eksplorasi properti pada peta Leaflet, dashboard pengguna terautentikasi, dan kueri UI melalui TanStack Query v5.",
        },
      },
      {
        id: "api-gateway",
        label: { en: "NestJS API Gateway", id: "NestJS API Gateway" },
        description: {
          en: "Exposes /api/v1/* REST endpoints with Helmet, Throttler rate limits, cookie JWT extraction, and ZodValidationPipe.",
          id: "Menyediakan endpoint REST /api/v1/* dengan Helmet, rate limit Throttler, ekstraksi JWT cookie, dan ZodValidationPipe.",
        },
      },
      {
        id: "redis-rpc-bus",
        label: {
          en: "Redis Transport & Shared Contracts",
          id: "Transport Redis & Kontrak Bersama",
        },
        description: {
          en: "Routes typed microservice commands and maps DomainError exceptions uniformly via @griya/nest-common.",
          id: "Merutekan perintah microservice bertipe aman dan memetakan eksepsi DomainError secara seragam lewat @griya/nest-common.",
        },
      },
      {
        id: "domain-services",
        label: {
          en: "Identity, Listing & Inquiry Services",
          id: "Layanan Identity, Listing & Inquiry",
        },
        description: {
          en: "Execute isolated business rules for token rotation, ReDoS-safe listing search, IDOR checks, and SMTP lead notifications.",
          id: "Menjalankan aturan bisnis terisolasi untuk rotasi token, pencarian listing tahan ReDoS, cek IDOR, dan notifikasi prospek SMTP.",
        },
      },
      {
        id: "mongodb-persistence",
        label: { en: "MongoDB 7 Persistence", id: "Persistensi MongoDB 7" },
        description: {
          en: "Stores User, RefreshToken, Listing, and Inquiry collections with Mongoose schemas and indexed query paths.",
          id: "Menyimpan koleksi User, RefreshToken, Listing, dan Inquiry dengan skema Mongoose dan jalur kueri terindeks.",
        },
      },
    ],
    resilienceScenarios: [
      {
        id: "griya-token-reuse",
        stepId: "domain-services",
        title: {
          en: "Refresh Token Reuse & IDOR Boundary Checks",
          id: "Deteksi Reuse Refresh Token & Proteksi IDOR",
        },
        normalExecution: {
          en: "The gateway extracts httpOnly cookie JWTs and routes commands over Redis to Identity and Listing services.",
          id: "Gateway mengekstrak JWT cookie httpOnly dan merutekan perintah lewat Redis ke layanan Identity dan Listing.",
        },
        failureScenario: {
          en: "A stolen refresh token is replayed after rotation, or an authenticated user attempts to modify another owner's listing.",
          id: "Refresh token yang dicuri dipakai ulang setelah rotasi, atau pengguna mencoba mengubah listing milik orang lain.",
        },
        recoveryStrategy: {
          en: "Identity service detects refresh-token reuse and revokes the token family immediately, while domain services enforce ownership checks and ReDoS-safe search filters.",
          id: "Layanan Identity mendeteksi pemakaian ulang refresh token dan mencabut keluarga token, sementara layanan domain menegakkan cek kepemilikan dan filter tahan ReDoS.",
        },
      },
      {
        id: "griya-rpc-errors",
        stepId: "redis-rpc-bus",
        title: {
          en: "Cross-Service Error Mapping Over Redis RPC",
          id: "Pemetaan Error Lintas Layanan pada Redis RPC",
        },
        normalExecution: {
          en: "Microservices exchange shared Zod-validated DTOs across Redis transport via @griya/nest-common.",
          id: "Microservice bertukar DTO tervalidasi Zod lewat transport Redis melalui @griya/nest-common.",
        },
        failureScenario: {
          en: "A downstream service rejects malformed ObjectIds or throws a domain validation failure inside an RPC handler.",
          id: "Layanan downstream menolak ObjectId cacat atau melempar kegagalan validasi domain di dalam handler RPC.",
        },
        recoveryStrategy: {
          en: "Shared RPC exception filters map DomainError payloads back across the gateway into deterministic HTTP error responses without leaking stack traces.",
          id: "Filter eksepsi RPC bersama memetakan payload DomainError kembali melalui gateway menjadi respons HTTP deterministik tanpa membocorkan stack trace.",
        },
      },
    ],
  },
  {
    slug: "tragapos",
    name: "TragaPOS: Headless Multi-Industry POS & Commerce Engine",
    domain: "github.com/dannyportfolio/TragaPOS",
    url: "https://github.com/dannyportfolio/TragaPOS",
    githubUrl: "https://github.com/dannyportfolio/TragaPOS",
    summary: {
      en: "A distributed, offline-first commerce engine written in Go 1.24 that compiles from one codebase into CLOUD (Kubernetes + PostgreSQL) and EDGE (SQLite WAL, CGO_ENABLED=0) runtime targets.",
      id: "Mesin commerce terdistribusi offline-first berbasis Go 1.24 yang dikompilasi dari satu codebase menjadi target runtime CLOUD (Kubernetes + PostgreSQL) dan EDGE (SQLite WAL, CGO_ENABLED=0).",
    },
    category: {
      en: "Distributed Systems & Edge Commerce",
      id: "Sistem Terdistribusi & Edge Commerce",
    },
    highlights: {
      en: [
        "Dual-mode Go binary (CLOUD and EDGE) switched via APP_MODE",
        "100% offline Ed25519 cryptographic QR ticket verification with double-scan prevention",
        "Polymorphic FulfillmentStrategy across F&B, Retail, Tourism, and Hospitality",
        "Transactional Outbox pattern with UUIDv7 identity and Physical Reality Wins sync",
        "Real-time WebSocket Hub for Kitchen Display Systems (KDS) and gate turnstiles",
      ],
      id: [
        "Biner Go dual-mode (CLOUD dan EDGE) yang dikendalikan melalui APP_MODE",
        "Verifikasi tiket QR kriptografis Ed25519 100% offline dengan pencegahan double-scan",
        "FulfillmentStrategy polimorfik untuk sektor F&B, Ritel, Wisata, dan Perhotelan",
        "Pola Transactional Outbox dengan identitas UUIDv7 dan kebijakan sinkronisasi Physical Reality Wins",
        "WebSocket Hub real-time untuk Kitchen Display System (KDS) dan gerbang turnstile",
      ],
    },
    technologies: [
      "Go 1.24",
      "Gin",
      "PostgreSQL",
      "SQLite WAL",
      "Ed25519",
      "WebSocket",
      "Kubernetes",
      "K3s",
      "Docker",
    ],
    problem: {
      en: "Multi-outlet retail, F&B, tourism parks, and hospitality venues suffer revenue loss when cloud-tethered POS terminals stall during ISP outages, while isolated desktop POS apps create fragmented inventory and ticket fraud.",
      id: "Gerai ritel, F&B, taman wisata, dan perhotelan kerap mengalami gangguan transaksi saat POS yang bergantung penuh pada cloud terputus dari internet, sementara aplikasi desktop terisolasi memicu fragmentasi stok dan celah duplikasi tiket.",
    },
    challenge: {
      en: "Running a single Clean Architecture Go codebase seamlessly across Cloud PostgreSQL and Edge SQLite WAL without CGO, guaranteeing atomic outbox sync without rejecting paid offline sales, and verifying QR tickets offline without double-redemption.",
      id: "Menjalankan satu codebase Go Clean Architecture secara mulus di atas PostgreSQL Cloud maupun SQLite WAL Edge tanpa CGO, menjamin sinkronisasi outbox atomik tanpa menolak transaksi offline yang sudah dibayar, serta memvalidasi tiket QR secara offline tanpa penukaran ganda.",
    },
    architecture: {
      en: "Clean Architecture and DDD in Go: Gin HTTP delivery with X-Idempotency-Key middleware and gorilla/websocket Hub, application usecases with strategy hooks, pure Go domain entities, and a unified SQL repository supporting PostgreSQL ($1) and SQLite (?) inside atomic transactions.",
      id: "Clean Architecture dan DDD di Go: lapisan delivery Gin HTTP dengan middleware X-Idempotency-Key dan gorilla/websocket Hub, usecase aplikasi dengan strategy hook, entitas domain Go murni, serta repositori SQL terpadu yang mendukung PostgreSQL ($1) dan SQLite (?) dalam transaksi atomik.",
    },
    contributions: {
      en: [
        "Engineered unified checkout, order/folio management, and background sync workers using time-ordered UUIDv7 and the Transactional Outbox pattern.",
        "Built polymorphic FulfillmentStrategy implementations for F&B BOM recipe deduction, Retail multi-UOM/batch tracking, Tourism Ed25519 QR verification, and Hospitality Open Folio room charges.",
        "Configured multi-stage Distroless Docker builds (CGO_ENABLED=0) alongside Cloud Kubernetes HPA and Edge K3s PVC deployment manifests.",
      ],
      id: [
        "Merancang unified checkout, manajemen order/folio, dan background sync worker menggunakan UUIDv7 berurutan waktu serta pola Transactional Outbox.",
        "Membangun implementasi FulfillmentStrategy polimorfik untuk pemotongan resep BOM F&B, multi-UOM/batch Ritel, verifikasi QR Ed25519 Wisata, dan Open Folio tagihan kamar Perhotelan.",
        "Menyiapkan build Docker Distroless multi-stage (CGO_ENABLED=0) beserta manifes deployment Cloud Kubernetes HPA dan Edge K3s PVC.",
      ],
    },
    reliability: {
      en: "Ensured through atomic transaction boundaries (WithTransaction), idempotency middleware, atomic redeemed_tickets insertion for offline gate scans, and Physical Reality Wins reconciliation alerting via STOCK_DISCREPANCY_ALERT.",
      id: "Dijamin melalui batas transaksi atomik (WithTransaction), middleware idempotensi, penyisipan atomik redeemed_tickets untuk pemindaian gerbang offline, serta rekonsiliasi Physical Reality Wins melalui STOCK_DISCREPANCY_ALERT.",
    },
    implementation: {
      en: [
        "Pure Go static binary using modernc.org/sqlite in WAL mode for Edge Mini PCs and lib/pq PostgreSQL for Central Cloud.",
        "Ed25519 asymmetric cryptography signing ticket payloads on Cloud and verifying signatures mathematically on offline Edge gates.",
        "Append-only outbox event pushing (/v1/sync/push) and delta catalog pulling (/v1/sync/pull) with graceful shutdown support.",
      ],
      id: [
        "Biner statis Go murni dengan modernc.org/sqlite mode WAL untuk Mini PC Edge dan lib/pq PostgreSQL untuk Cloud Pusat.",
        "Kriptografi asimetris Ed25519 untuk penandatanganan payload tiket di Cloud dan verifikasi matematis secara offline di gerbang Edge.",
        "Push event outbox append-only (/v1/sync/push) dan pull katalog delta (/v1/sync/pull) dengan dukungan graceful shutdown.",
      ],
    },
    caseStudy: true,
    architectureSteps: [
      {
        id: "cloud-hub",
        label: {
          en: "Cloud Central Hub (K8s + PostgreSQL)",
          id: "Hub Pusat Cloud (K8s + PostgreSQL)",
        },
        description: {
          en: "Manages master catalog, multi-tenant coordination, Ed25519 ticket signing, and idempotent sync ingestion.",
          id: "Mengelola master katalog, koordinasi multi-tenant, penandatanganan tiket Ed25519, dan ingesti sinkronisasi idempoten.",
        },
      },
      {
        id: "delta-outbox-sync",
        label: { en: "Delta & Outbox Sync Engine", id: "Mesin Sinkronisasi Delta & Outbox" },
        description: {
          en: "Pulls catalog updates (/v1/sync/pull) and pushes append-only outbox events (/v1/sync/push) asynchronously.",
          id: "Menarik pembaruan katalog (/v1/sync/pull) dan mengirim event outbox append-only (/v1/sync/push) secara asinkron.",
        },
      },
      {
        id: "edge-checkout",
        label: { en: "Edge Checkout & Strategy Hooks", id: "Checkout Edge & Strategy Hooks" },
        description: {
          en: "Executes F&B, Retail, Tourism, and Hospitality fulfillment strategies inside atomic SQLite WAL transactions.",
          id: "Mengeksekusi strategi pemenuhan F&B, Ritel, Wisata, dan Perhotelan di dalam transaksi atomik SQLite WAL.",
        },
      },
      {
        id: "offline-ed25519",
        label: { en: "Offline Ed25519 Gate Verifier", id: "Verifikator Gerbang Ed25519 Offline" },
        description: {
          en: "Validates QR signatures and expiry locally without WAN, recording redemptions atomically to block double-scans.",
          id: "Memvalidasi tanda tangan QR dan masa berlaku secara lokal tanpa WAN serta mencatat penukaran secara atomik untuk mencegah scan ganda.",
        },
      },
      {
        id: "ws-kds-hub",
        label: { en: "WebSocket KDS & Turnstile Hub", id: "Hub WebSocket KDS & Turnstile" },
        description: {
          en: "Broadcasts real-time kitchen tickets and gate unlock events over local outlet LAN.",
          id: "Menyiarkan tiket dapur dan sinyal pembukaan gerbang secara real-time melalui jaringan LAN outlet lokal.",
        },
      },
    ],
    resilienceScenarios: [
      {
        id: "tragapos-wan-disconnect",
        stepId: "delta-outbox-sync",
        title: {
          en: "Outlet Internet Loss During Peak Checkout",
          id: "Putusnya Internet Outlet saat Jam Sibuk Checkout",
        },
        normalExecution: {
          en: "Edge checkout writes transactions to local SQLite WAL and streams append-only outbox events with UUIDv7 IDs to the Cloud Hub.",
          id: "Checkout Edge mencatat transaksi ke SQLite WAL lokal dan mengirim event outbox append-only ber-ID UUIDv7 ke Cloud Hub.",
        },
        failureScenario: {
          en: "WAN connectivity drops completely at a venue while cashiers continue taking orders and kitchen displays stay active on LAN.",
          id: "Koneksi WAN terputus total di lokasi sementara kasir terus melayani pesanan dan layar dapur tetap berjalan di LAN.",
        },
        recoveryStrategy: {
          en: "Edge mode operates autonomously on SQLite WAL and local WebSocket LAN broadcasts, then drains queued outbox events idempotently via /v1/sync/push when WAN returns.",
          id: "Mode Edge beroperasi mandiri di SQLite WAL dan broadcast LAN WebSocket, lalu menyinkronkan antrean outbox secara idempoten lewat /v1/sync/push saat WAN pulih.",
        },
      },
      {
        id: "tragapos-offline-qr-replay",
        stepId: "offline-ed25519",
        title: {
          en: "Offline QR Ticket Verification & Double-Scan Prevention",
          id: "Verifikasi Tiket QR Offline & Pencegahan Scan Ganda",
        },
        normalExecution: {
          en: "Cloud Hub signs issued tickets with Ed25519 private keys so Edge gates verify signatures locally using the embedded public key.",
          id: "Cloud Hub menandatangani tiket dengan kunci privat Ed25519 sehingga gerbang Edge memverifikasi tanda tangan secara lokal.",
        },
        failureScenario: {
          en: "A visitor presents a forged QR payload or attempts to reuse an already redeemed ticket while the gate has no internet access.",
          id: "Pengunjung memindai payload QR palsu atau mencoba memakai ulang tiket yang sudah ditukar saat gerbang offline.",
        },
        recoveryStrategy: {
          en: "Local Ed25519 signature checks reject forged payloads in constant time and atomic SQLite WAL redemption records block duplicate gate entries immediately.",
          id: "Verifikasi Ed25519 lokal menolak payload palsu dan pencatatan penukaran atomik di SQLite WAL langsung memblokir scan ganda.",
        },
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
