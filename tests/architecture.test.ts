import assert from "node:assert/strict";
import test from "node:test";
import { getEngineeringArticle, publishedEngineeringArticles } from "../src/data/engineering.ts";
import { DEFAULT_ROLE, resolveRole } from "../src/data/resume/role-presets.ts";
import { isTheme } from "../src/lib/browser/storage.ts";
import { SITE_URL } from "../src/lib/config/site.ts";
import {
  PROJECT_TO_ENGINEERING_RELATIONS,
  selectRelatedBySlug,
} from "../src/lib/content/related-content.ts";
import { buildRssXml, escapeXml } from "../src/lib/content/rss.ts";
import { buildInquiryBrief, buildInquiryMailto } from "../src/lib/contact/inquiry.ts";
import { serializeJsonLd, stripUrlScheme } from "../src/lib/utils.ts";

test("SITE_URL is a valid normalized origin without a trailing slash", () => {
  const parsed = new URL(SITE_URL);
  assert.ok(parsed.protocol === "https:" || parsed.protocol === "http:");
  assert.equal(SITE_URL.endsWith("/"), false);
});

test("stripUrlScheme normalizes http, https, www, and trailing slashes", () => {
  assert.equal(stripUrlScheme("https://www.example.com/"), "example.com");
  assert.equal(stripUrlScheme("http://github.com/dannyportfolio/"), "github.com/dannyportfolio");
});

test("serializeJsonLd escapes < characters to prevent script tag breakout", () => {
  const output = serializeJsonLd({ title: "</script><script>alert(1)</script>" });
  assert.equal(output.includes("<"), false);
  assert.equal(output.includes("\\u003c/script>"), true);
});

test("resolveRole accepts valid role IDs and falls back to DEFAULT_ROLE", () => {
  assert.equal(resolveRole("backend"), "backend");
  assert.equal(resolveRole("fullstack"), "fullstack");
  assert.equal(resolveRole("unknown-role"), DEFAULT_ROLE);
  assert.equal(resolveRole(null), DEFAULT_ROLE);
});

test("isTheme validates light and dark theme values strictly", () => {
  assert.equal(isTheme("light"), true);
  assert.equal(isTheme("dark"), true);
  assert.equal(isTheme("system"), false);
  assert.equal(isTheme(null), false);
});

test("publishedEngineeringArticles only exposes published articles", () => {
  assert.ok(publishedEngineeringArticles.length > 0);
  for (const article of publishedEngineeringArticles) {
    assert.equal(article.published, true);
    assert.equal(getEngineeringArticle(article.slug)?.slug, article.slug);
  }
});

test("selectRelatedBySlug prioritizes curated relations before keyword fallback", () => {
  const related = selectRelatedBySlug(
    "chainflow",
    publishedEngineeringArticles,
    PROJECT_TO_ENGINEERING_RELATIONS,
    ["Go", "PostgreSQL"],
    2,
    (article) => article.topics,
  );
  assert.equal(related.length, 2);
  assert.equal(related[0]?.slug, "production-ready-apis");
  assert.equal(related[1]?.slug, "background-jobs");
});

test("buildRssXml generates valid RSS 2.0 XML with escaped entities and newest-first order", () => {
  assert.equal(escapeXml(`A & B <tag> "quote"`), "A &amp; B &lt;tag&gt; &quot;quote&quot;");
  const xml = buildRssXml({
    siteUrl: SITE_URL,
    title: "Danial Fachrudin & Systems",
    description: "Engineering feed <test>",
    items: [
      {
        title: "Older Post",
        link: `${SITE_URL}/blog/older/`,
        description: "Summary 1",
        publishedDate: "2026-01-10",
        categories: ["Backend"],
      },
      {
        title: "Newer & Better Post",
        link: `${SITE_URL}/blog/newer/`,
        description: "Summary 2 <tag>",
        publishedDate: "2026-10-15",
        categories: ["Distributed Systems", "Go"],
      },
    ],
  });

  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('<rss version="2.0"'));
  assert.ok(xml.includes("Danial Fachrudin &amp; Systems"));
  assert.ok(xml.includes("Newer &amp; Better Post"));
  assert.ok(xml.includes("Summary 2 &lt;tag&gt;"));
  assert.ok(xml.indexOf("Newer &amp; Better Post") < xml.indexOf("Older Post"));
});

test("buildInquiryBrief and buildInquiryMailto format structured mailto links cleanly", () => {
  const brief = buildInquiryBrief({
    engagementLabel: "Full-Time Engineering Role",
    timelineLabel: "Next 1-3 months",
    notes: "Distributed Go services",
    locale: "en",
  });
  assert.equal(brief.subject, "[Inquiry] Full-Time Engineering Role — Danial Fachrudin");
  assert.ok(brief.body.includes("Distributed Go services"));

  const mailto = buildInquiryMailto({
    email: "danialfacrudin@gmail.com",
    engagementLabel: "Full-Time Engineering Role",
    timelineLabel: "Next 1-3 months",
    notes: "Distributed Go services",
    locale: "en",
  });
  assert.ok(mailto.startsWith("mailto:danialfacrudin@gmail.com?subject="));
  assert.ok(!mailto.includes("+"), "Mailto URL should encode spaces as %20, not +");
});
