import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { publishedEngineeringArticles } from "@/data/engineering";
import { publishedBlogPosts } from "@/data/blog";
import { documentedJourneyChapters } from "@/data/journey";
import { SITE_URL } from "@/lib/config/site";

export const dynamic = "force-static";

function resolveLatestContentDate(): Date {
  const timestamps = [
    ...publishedBlogPosts.map((post) => Date.parse(post.updatedDate ?? post.publishedDate)),
    ...publishedEngineeringArticles.map((article) => Date.parse(article.publishedDate)),
  ].filter((value) => Number.isFinite(value));

  if (timestamps.length === 0) {
    return new Date("2026-01-01T00:00:00.000Z");
  }

  return new Date(Math.max(...timestamps));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestContentDate = resolveLatestContentDate();
  const staticRoutes = ["/", "/projects/", "/engineering/", "/blog/", "/journey/", "/resume/"];

  const entries: MetadataRoute.Sitemap = [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: latestContentDate,
      changeFrequency: (path === "/" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "/" ? 1.0 : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${SITE_URL}/case-studies/${project.slug}/`,
      lastModified: latestContentDate,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...publishedEngineeringArticles.map((article) => ({
      url: `${SITE_URL}/engineering/${article.slug}/`,
      lastModified: new Date(article.publishedDate),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...publishedBlogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      lastModified: new Date(post.updatedDate ?? post.publishedDate),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...documentedJourneyChapters.map((chapter) => ({
      url: `${SITE_URL}/journey/${chapter.slug}/`,
      lastModified: latestContentDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return entries;
}
