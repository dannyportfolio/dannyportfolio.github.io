import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { CaseStudyContent } from "@/components/engineering/case-study-content";
import { getProject, projects } from "@/data/projects";
import { AUTHOR_NAME, SITE_URL } from "@/lib/config/site";
import { serializeJsonLd } from "@/lib/utils";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }
  return {
    title: `${project.name} System Brief`,
    description: project.summary.en,
    alternates: {
      canonical: `/case-studies/${slug}/`,
    },
    openGraph: {
      title: `${project.name} — Architecture System Brief`,
      description: project.summary.en,
      type: "article",
      url: `${SITE_URL}/case-studies/${slug}/`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Architecture System Brief`,
      description: project.summary.en,
    },
  };
}

export default async function CaseStudy({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `${project.name} — System Architecture Brief`,
    description: project.summary.en,
    author: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: `${SITE_URL}/`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/case-studies/${slug}/`,
    },
    keywords: project.technologies.join(", "),
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(caseStudyJsonLd),
        }}
      />
      <CaseStudyContent project={project} />
    </SiteShell>
  );
}
