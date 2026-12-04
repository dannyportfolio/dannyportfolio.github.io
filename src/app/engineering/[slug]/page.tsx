import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { EngineeringDetailContent } from "@/components/engineering/engineering-detail-content";
import { getEngineeringArticle, publishedEngineeringArticles } from "@/data/engineering";
import { AUTHOR_NAME, SITE_URL } from "@/lib/config/site";
import { serializeJsonLd } from "@/lib/utils";

type EngineeringPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedEngineeringArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: EngineeringPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getEngineeringArticle(slug);
  if (!article) {
    return {
      title: "Engineering Note Not Found",
    };
  }
  return {
    title: `${article.title.en} — Engineering Notes`,
    description: article.excerpt.en,
    alternates: {
      canonical: `/engineering/${slug}/`,
    },
    openGraph: {
      title: `${article.title.en} | Danial Fachrudin`,
      description: article.excerpt.en,
      type: "article",
      publishedTime: article.publishedDate,
      url: `${SITE_URL}/engineering/${slug}/`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title.en} | Danial Fachrudin`,
      description: article.excerpt.en,
    },
  };
}

export default async function EngineeringDetailPage({ params }: EngineeringPageProps) {
  const { slug } = await params;
  const article = getEngineeringArticle(slug);
  if (!article) notFound();

  const relatedArticles = publishedEngineeringArticles
    .filter((item) => item.slug !== slug)
    .slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title.en,
    description: article.excerpt.en,
    datePublished: article.publishedDate,
    author: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: `${SITE_URL}/`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/engineering/${slug}/`,
    },
    keywords: article.topics.join(", "),
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(articleJsonLd),
        }}
      />
      <EngineeringDetailContent article={article} relatedArticles={relatedArticles} />
    </SiteShell>
  );
}
