import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { ProjectsPageContent } from "@/components/projects/projects-page-content";
import { SITE_URL } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected engineering projects, architectures, and production systems by Danial Fachrudin.",
  alternates: {
    canonical: "/projects/",
  },
  openGraph: {
    title: "Projects — Danial Fachrudin",
    description:
      "Selected engineering projects, architectures, and production systems by Danial Fachrudin.",
    type: "website",
    url: `${SITE_URL}/projects/`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Danial Fachrudin",
    description:
      "Selected engineering projects, architectures, and production systems by Danial Fachrudin.",
  },
};

export default function ProjectsPage() {
  return (
    <SiteShell>
      <ProjectsPageContent />
    </SiteShell>
  );
}
