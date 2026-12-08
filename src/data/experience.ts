import { masterProfile } from "./resume/master-profile.ts";

export type Experience = {
  company: string;
  companyUrl?: string;
  position: string;
  employmentType: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
};

const roleTechnologies: Record<string, string[]> = {
  "80and-company": ["TypeScript", "Node.js", "NestJS", "Go (Golang)"],
  "independent-engineering": [
    "TypeScript",
    "Next.js",
    "Node.js",
    "Go",
    "Python",
    "PostgreSQL / MySQL",
    "Docker",
    "AWS Lambda",
  ],
};

const roleSummaries: Record<string, string> = {
  "80and-company":
    "Contributed remotely as a Backend Engineer under a seasonal international contract across TypeScript, Node.js, NestJS, and Go services.",
  "independent-engineering":
    "Started software engineering in 2021 building backend services, REST APIs, relational SQL databases, and web applications before launching freelance client services in 2023, acquiring clients directly and delivering production platforms (Operational Management System for PT Trukindo Logistik Prima, Veloura ERP) and cloud deployments. Seeking full-time engineering roles while open to contract engagements.",
};

export const experiences: Experience[] = masterProfile.experience.map((entry) => ({
  company: entry.organization,
  companyUrl: entry.organizationUrl,
  position: entry.title,
  employmentType: entry.employmentType,
  period: entry.periodLabel ?? `${entry.startYear} - ${entry.endYear}`,
  location: entry.location === "Remote" ? "Remote · Available internationally" : entry.location,
  responsibilities: entry.bullets.map((bullet) => bullet.text),
  technologies: roleTechnologies[entry.id] ?? [],
  contributions: [roleSummaries[entry.id] ?? entry.bullets[0]?.text ?? ""],
}));
