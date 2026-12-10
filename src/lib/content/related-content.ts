export type CuratedRelationMap = Record<string, string[]>;

export const PROJECT_TO_ENGINEERING_RELATIONS: CuratedRelationMap = {
  "wms-laravel-rust": ["production-ready-apis", "production-observability", "database-indexing"],
  chainflow: ["production-ready-apis", "background-jobs", "production-observability"],
  lendloop: ["background-jobs", "production-ready-apis", "response-projection"],
  opspilot: ["production-ready-apis", "response-projection", "database-indexing"],
  "idx-trading-assistant": ["production-observability", "avoiding-n-plus-one"],
  veloura: ["database-indexing", "avoiding-n-plus-one", "response-projection"],
  astraops: ["production-ready-apis", "database-indexing"],
  "griya-properti": ["redis-caching", "response-projection", "production-ready-apis"],
  tragapos: ["background-jobs", "production-observability", "database-indexing"],
};

export const PROJECT_TO_BLOG_RELATIONS: CuratedRelationMap = {
  "wms-laravel-rust": [
    "cloud-computing-modern-developer-guide",
    "docker-vs-kubernetes-cloud-deployment",
  ],
  chainflow: ["cloud-to-edge-pos-kubernetes-golang-nats", "docker-vs-kubernetes-cloud-deployment"],
  lendloop: [
    "serverless-architecture-cara-kerja-implementasi",
    "cloud-computing-modern-developer-guide",
  ],
  opspilot: [
    "serverless-architecture-cara-kerja-implementasi",
    "docker-vs-kubernetes-cloud-deployment",
  ],
  "idx-trading-assistant": [
    "big-o-notation-algorithm-complexity",
    "inference-engineering-production-ai-systems",
  ],
  veloura: ["big-o-notation-algorithm-complexity", "docker-vs-kubernetes-cloud-deployment"],
  astraops: ["cloud-computing-modern-developer-guide", "terraform-production-engineering-guide"],
  "griya-properti": [
    "docker-vs-kubernetes-cloud-deployment",
    "cloud-computing-modern-developer-guide",
  ],
  tragapos: ["cloud-to-edge-pos-kubernetes-golang-nats", "docker-vs-kubernetes-cloud-deployment"],
};

export const BLOG_TO_PROJECT_RELATIONS: CuratedRelationMap = {
  "cloud-to-edge-pos-kubernetes-golang-nats": ["tragapos", "chainflow"],
  "serverless-architecture-cara-kerja-implementasi": ["opspilot", "lendloop"],
  "docker-vs-kubernetes-cloud-deployment": ["tragapos", "griya-properti"],
  "terraform-production-engineering-guide": ["opspilot", "chainflow"],
  "big-o-notation-algorithm-complexity": ["idx-trading-assistant", "veloura"],
  "inference-engineering-production-ai-systems": ["idx-trading-assistant", "chainflow"],
  "cloud-computing-modern-developer-guide": ["opspilot", "astraops"],
  "dragos-canary-tokens-ai-inference-supply-chain": ["opspilot", "griya-properti"],
  "cve-2026-123890-vmware-vcenter-auth-bypass-zero-day": ["opspilot", "griya-properti"],
  "noisytcp-cve-2026-99288-linux-multi-queue-dos": ["chainflow", "tragapos"],
};

export const BLOG_TO_ENGINEERING_RELATIONS: CuratedRelationMap = {
  "cloud-to-edge-pos-kubernetes-golang-nats": ["background-jobs", "production-observability"],
  "serverless-architecture-cara-kerja-implementasi": ["production-ready-apis", "database-indexing"],
  "docker-vs-kubernetes-cloud-deployment": [
    "production-observability",
    "terraform-state-and-blast-radius",
  ],
  "terraform-production-engineering-guide": [
    "terraform-state-and-blast-radius",
    "production-observability",
  ],
  "big-o-notation-algorithm-complexity": ["avoiding-n-plus-one", "database-indexing"],
  "inference-engineering-production-ai-systems": ["redis-caching", "production-observability"],
  "cve-2026-123890-vmware-vcenter-auth-bypass-zero-day": [
    "response-projection",
    "production-ready-apis",
  ],
  "dragos-canary-tokens-ai-inference-supply-chain": [
    "production-observability",
    "response-projection",
  ],
  "noisytcp-cve-2026-99288-linux-multi-queue-dos": [
    "production-ready-apis",
    "production-observability",
  ],
};

export const ENGINEERING_TO_PROJECT_RELATIONS: CuratedRelationMap = {
  "production-ready-apis": ["chainflow", "opspilot"],
  "avoiding-n-plus-one": ["veloura", "griya-properti"],
  "response-projection": ["opspilot", "griya-properti"],
  "redis-caching": ["griya-properti", "opspilot"],
  "background-jobs": ["chainflow", "lendloop"],
  "database-indexing": ["veloura", "chainflow"],
  "production-observability": ["chainflow", "tragapos"],
  "terraform-state-and-blast-radius": ["opspilot", "tragapos"],
};

export const ENGINEERING_TO_BLOG_RELATIONS: CuratedRelationMap = {
  "production-ready-apis": [
    "serverless-architecture-cara-kerja-implementasi",
    "cloud-to-edge-pos-kubernetes-golang-nats",
  ],
  "avoiding-n-plus-one": [
    "big-o-notation-algorithm-complexity",
    "inference-engineering-production-ai-systems",
  ],
  "response-projection": [
    "cve-2026-123890-vmware-vcenter-auth-bypass-zero-day",
    "dragos-canary-tokens-ai-inference-supply-chain",
  ],
  "redis-caching": [
    "inference-engineering-production-ai-systems",
    "docker-vs-kubernetes-cloud-deployment",
  ],
  "background-jobs": [
    "cloud-to-edge-pos-kubernetes-golang-nats",
    "serverless-architecture-cara-kerja-implementasi",
  ],
  "database-indexing": [
    "big-o-notation-algorithm-complexity",
    "cloud-to-edge-pos-kubernetes-golang-nats",
  ],
  "production-observability": [
    "noisytcp-cve-2026-99288-linux-multi-queue-dos",
    "cloud-to-edge-pos-kubernetes-golang-nats",
  ],
  "terraform-state-and-blast-radius": [
    "terraform-production-engineering-guide",
    "docker-vs-kubernetes-cloud-deployment",
  ],
};

export function selectRelatedBySlug<T extends { slug: string }>(
  sourceSlug: string,
  candidates: T[],
  curatedMap: CuratedRelationMap,
  keywords: string[] = [],
  limit = 2,
  getCandidateKeywords?: (item: T) => string[],
): T[] {
  const bySlug = new Map(candidates.map((item) => [item.slug, item]));
  const selected: T[] = [];
  const seen = new Set<string>();

  for (const slug of curatedMap[sourceSlug] ?? []) {
    const match = bySlug.get(slug);
    if (match && !seen.has(match.slug)) {
      selected.push(match);
      seen.add(match.slug);
      if (selected.length >= limit) {
        return selected;
      }
    }
  }

  if (keywords.length > 0 && getCandidateKeywords) {
    const sourceTokens = new Set(keywords.map((k) => k.toLowerCase()));
    const ranked = candidates
      .filter((item) => !seen.has(item.slug))
      .map((item) => {
        const overlap = getCandidateKeywords(item).filter((token) =>
          sourceTokens.has(token.toLowerCase()),
        ).length;
        return { item, overlap };
      })
      .filter((entry) => entry.overlap > 0)
      .sort((a, b) => b.overlap - a.overlap);

    for (const entry of ranked) {
      selected.push(entry.item);
      seen.add(entry.item.slug);
      if (selected.length >= limit) {
        return selected;
      }
    }
  }

  for (const item of candidates) {
    if (!seen.has(item.slug)) {
      selected.push(item);
      seen.add(item.slug);
      if (selected.length >= limit) {
        break;
      }
    }
  }

  return selected;
}
