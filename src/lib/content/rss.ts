export type RssFeedItem = {
  title: string;
  link: string;
  description: string;
  publishedDate: string;
  categories: string[];
};

export function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function formatRssDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return new Date("2026-01-01T00:00:00Z").toUTCString();
  }
  return parsed.toUTCString();
}

export function buildRssXml({
  siteUrl,
  title,
  description,
  items,
}: {
  siteUrl: string;
  title: string;
  description: string;
  items: RssFeedItem[];
}): string {
  const sortedItems = [...items].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  const lastBuildDate = sortedItems[0]
    ? formatRssDate(sortedItems[0].publishedDate)
    : new Date("2026-01-01T00:00:00Z").toUTCString();

  const itemsXml = sortedItems
    .map((item) => {
      const categoriesXml = item.categories
        .map((category) => `      <category>${escapeXml(category)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${escapeXml(item.link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(item.link)}</guid>`,
        `      <pubDate>${formatRssDate(item.publishedDate)}</pubDate>`,
        `      <description>${escapeXml(item.description)}</description>`,
        categoriesXml,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(title)}</title>`,
    `    <link>${escapeXml(siteUrl)}</link>`,
    `    <description>${escapeXml(description)}</description>`,
    "    <language>en</language>",
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(`${siteUrl}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
