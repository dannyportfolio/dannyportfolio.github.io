import type { LocalizedText, Project } from "../../data/projects.ts";

export type ProjectDomainId =
  "all" | "distributed-cloud" | "fullstack-platforms" | "enterprise-operations" | "fintech-data";

export type ProjectDomainOption = {
  id: ProjectDomainId;
  label: LocalizedText;
};

export const PROJECT_DOMAIN_OPTIONS: ProjectDomainOption[] = [
  {
    id: "all",
    label: { en: "All Domains", id: "Semua Domain" },
  },
  {
    id: "distributed-cloud",
    label: { en: "Distributed & Cloud", id: "Terdistribusi & Cloud" },
  },
  {
    id: "fullstack-platforms",
    label: { en: "Full-Stack & Microservices", id: "Full-Stack & Microservices" },
  },
  {
    id: "enterprise-operations",
    label: { en: "Commercial ERP & Logistics", id: "ERP & Logistik Komersial" },
  },
  {
    id: "fintech-data",
    label: { en: "FinTech & Data Pipelines", id: "FinTech & Pipeline Data" },
  },
];

const DOMAIN_BY_SLUG: Record<string, Exclude<ProjectDomainId, "all">> = {
  "wms-laravel-rust": "enterprise-operations",
  chainflow: "distributed-cloud",
  opspilot: "distributed-cloud",
  tragapos: "distributed-cloud",
  lendloop: "fullstack-platforms",
  "griya-properti": "fullstack-platforms",
  veloura: "enterprise-operations",
  astraops: "enterprise-operations",
  "idx-trading-assistant": "fintech-data",
};

export const PROJECT_TECH_FILTERS = [
  "all",
  "Go",
  "Rust",
  "TypeScript",
  "Next.js",
  "PostgreSQL",
  "Docker",
  "AWS Lambda",
  "NestJS",
  "Python",
] as const;

export type ProjectTechFilter = (typeof PROJECT_TECH_FILTERS)[number];

export function getProjectDomain(slug: string): Exclude<ProjectDomainId, "all"> {
  return DOMAIN_BY_SLUG[slug] ?? "fullstack-platforms";
}

export function matchesProjectTechnology(project: Project, technology: string): boolean {
  if (!technology || technology === "all") {
    return true;
  }

  const target = technology.trim().toLowerCase();
  return project.technologies.some((entry) => {
    const normalized = entry.trim().toLowerCase();
    return normalized === target || normalized.startsWith(`${target} `);
  });
}

export function filterProjects(
  items: Project[],
  criteria: { domain?: ProjectDomainId; technology?: string },
): Project[] {
  const domain = criteria.domain ?? "all";
  const technology = criteria.technology ?? "all";

  return items.filter((project) => {
    const matchesDomain = domain === "all" || getProjectDomain(project.slug) === domain;
    const matchesTech = matchesProjectTechnology(project, technology);
    return matchesDomain && matchesTech;
  });
}
