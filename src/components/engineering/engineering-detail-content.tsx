"use client";

import Link from "next/link";
import { AnimatedIntro, AnimatedWords } from "@/components/motion/animated-text";
import { ReadingProgressBar } from "@/components/motion/reading-progress-bar";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/ui/code-block";
import type { EngineeringArticle } from "@/data/engineering";
import { useLocale } from "@/context/locale-context";
import { useActiveSection } from "@/hooks/use-active-section";
import { getRelatedForEngineeringArticle } from "@/lib/content/portfolio-relations";
import { translations } from "@/data/translations";

export function EngineeringDetailContent({
  article,
  relatedArticles = [],
}: {
  article: EngineeringArticle;
  relatedArticles?: EngineeringArticle[];
}) {
  const { locale, setLocale } = useLocale();
  const t = translations.engineeringPage;
  const rx = translations.readingUx;
  const sectionIds = article.sections.map((_, idx) => `section-${idx}`);
  const activeSection = useActiveSection(sectionIds);
  const relatedContent = getRelatedForEngineeringArticle(article);

  return (
    <article className="case-study case-study-hero">
      <ReadingProgressBar label={rx.progressLabel[locale]} />
      <header className="case-header article-header">
        <div className="container">
          <nav className="case-breadcrumb" aria-label="Breadcrumb">
            <Link href="/engineering" className="text-link">
              {t.backToNotes[locale]}
            </Link>
          </nav>

          <div className="article-header-top">
            <p className="eyebrow" style={{ margin: 0 }}>
              {locale === "en" ? "Engineering Note" : "Catatan Rekayasa"}
            </p>
            <div
              className="article-lang-switcher"
              role="group"
              aria-label="Article translation language"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`article-lang-button ${locale === "en" ? "is-active" : ""}`}
                aria-pressed={locale === "en"}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLocale("id")}
                className={`article-lang-button ${locale === "id" ? "is-active" : ""}`}
                aria-pressed={locale === "id"}
              >
                Bahasa Indonesia
              </button>
            </div>
          </div>

          <AnimatedWords className="article-title" text={article.title[locale]} />
          <AnimatedIntro className="article-summary">{article.excerpt[locale]}</AnimatedIntro>

          <div className="article-meta-bar">
            <div className="article-meta-details">
              <span>
                {locale === "en" ? "Published:" : "Diterbitkan:"} {article.publishedDate}
              </span>
              <span className="article-meta-sep" aria-hidden="true">
                ·
              </span>
              <span>{article.readingTime[locale]}</span>
            </div>
            <div className="article-meta-tags">
              {article.topics.map((topic) => (
                <Badge key={topic}>{topic}</Badge>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="container case-layout">
        <aside className="case-index" aria-label="Sections">
          <span className="mono">{locale === "en" ? "Sections" : "Daftar Bagian"}</span>
          {article.sections.map((section, idx) => {
            const sectionId = `section-${idx}`;
            const isActive = activeSection === sectionId;
            return (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "location" : undefined}
              >
                {section.heading[locale]}
              </a>
            );
          })}
        </aside>

        <div className="case-content">
          {article.sections.map((section, idx) => (
            <section id={`section-${idx}`} key={idx} className="article-section">
              <h2>{section.heading[locale]}</h2>
              {section.paragraphs[locale].map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {section.code && (
                <CodeBlock
                  language={section.code.language}
                  snippet={section.code.snippet}
                  caption={section.code.caption?.[locale]}
                />
              )}
            </section>
          ))}

          {(relatedContent.projects.length > 0 || relatedContent.posts.length > 0) && (
            <div className="related-crosslinks">
              {relatedContent.projects.length > 0 && (
                <div className="related-crosslinks__group">
                  <h3>{rx.relatedSystems[locale]}</h3>
                  <div
                    className="article-grid"
                    style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
                  >
                    {relatedContent.projects.map((proj) => (
                      <Link
                        key={proj.slug}
                        href={`/case-studies/${proj.slug}`}
                        className="article-card article-card-interactive"
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        <p className="mono">/case-studies/{proj.slug}</p>
                        <h4 style={{ fontSize: "1.02rem", margin: "8px 0" }}>{proj.name}</h4>
                        <p style={{ fontSize: "0.86rem", color: "var(--muted)" }}>
                          {proj.summary[locale]}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {relatedContent.posts.length > 0 && (
                <div className="related-crosslinks__group">
                  <h3>{rx.relatedBlogPosts[locale]}</h3>
                  <div
                    className="article-grid"
                    style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
                  >
                    {relatedContent.posts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="article-card article-card-interactive"
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        <p className="mono">/blog/{post.slug}</p>
                        <h4 style={{ fontSize: "1.02rem", margin: "8px 0" }}>
                          {post.title[locale]}
                        </h4>
                        <p style={{ fontSize: "0.86rem", color: "var(--muted)" }}>
                          {post.summary[locale]}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {relatedArticles.length > 0 && (
            <div
              style={{ marginTop: "60px", paddingTop: "32px", borderTop: "1px solid var(--line)" }}
            >
              <h3 style={{ marginBottom: "20px" }}>
                {locale === "en" ? "Related Engineering Notes" : "Catatan Rekayasa Terkait"}
              </h3>
              <div
                className="article-grid"
                style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
              >
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/engineering/${rel.slug}`}
                    className="article-card article-card-interactive"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <p className="mono">/{rel.slug}</p>
                    <h4 style={{ fontSize: "1.05rem", margin: "8px 0" }}>{rel.title[locale]}</h4>
                    <p style={{ fontSize: "0.88rem", color: "var(--muted)" }}>
                      {rel.excerpt[locale]}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: "48px" }}>
            <Link href="/engineering" className="button button-secondary">
              {t.backToNotes[locale]}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
