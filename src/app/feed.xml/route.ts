import { publishedBlogPosts } from "@/data/blog";
import { publishedEngineeringArticles } from "@/data/engineering";
import { AUTHOR_NAME, SITE_URL } from "@/lib/config/site";
import { buildRssXml } from "@/lib/content/rss";

export const dynamic = "force-static";

export function GET() {
  const items = [
    ...publishedBlogPosts.map((post) => ({
      title: post.title.en,
      link: `${SITE_URL}/blog/${post.slug}/`,
      description: post.summary.en,
      publishedDate: post.updatedDate ?? post.publishedDate,
      categories: [post.category.en, ...post.tags],
    })),
    ...publishedEngineeringArticles.map((article) => ({
      title: article.title.en,
      link: `${SITE_URL}/engineering/${article.slug}/`,
      description: article.excerpt.en,
      publishedDate: article.publishedDate,
      categories: article.topics,
    })),
  ];

  const xml = buildRssXml({
    siteUrl: SITE_URL,
    title: `${AUTHOR_NAME} — Engineering Blog & Notes`,
    description:
      "Technical deep dives, system architecture notes, security analyses, and distributed systems engineering by Danial Fachrudin.",
    items,
  });

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
