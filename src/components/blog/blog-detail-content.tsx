"use client";

import Link from "next/link";
import { AnimatedIntro, AnimatedWords } from "@/components/motion/animated-text";
import { ReadingProgressBar } from "@/components/motion/reading-progress-bar";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/ui/code-block";
import type { BlogPost } from "@/data/blog";
import { useLocale } from "@/context/locale-context";
import { useActiveSection } from "@/hooks/use-active-section";
import { getRelatedForBlogPost } from "@/lib/content/portfolio-relations";
import { translations } from "@/data/translations";
import { InferencePipelineDiagram } from "@/components/blog/inference-pipeline-diagram";
import { InferenceArchitectureDiagram } from "@/components/blog/inference-architecture-diagram";
import { ComplexityGrowthExplorer } from "@/components/engineering/complexity-growth-explorer";
import { BuzzerNetworkDiagram } from "@/components/blog/buzzer-network-diagram";
import { LawfulInterceptionDiagram } from "@/components/blog/lawful-interception-diagram";

function FormattedText({ content }: { content: string }) {
  if (!content) return null;
  // Regex matches [label](url), **bold**, `code`, or *italic*
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  const parts = content.split(tokenRegex);

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (part.startsWith("[") && part.endsWith(")")) {
          const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
          if (match) {
            const [, label, url] = match;
            const isExternal = url.startsWith("http");
            return (
              <a
                key={index}
                href={url}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="text-link"
              >
                {label}
              </a>
            );
          }
        }
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={index} className="mono article-inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return <em key={index}>{part.slice(1, -1)}</em>;
        }
        return part;
      })}
    </>
  );
}

export function BlogDetailContent({
  post,
  relatedPosts = [],
}: {
  post: BlogPost;
  relatedPosts?: BlogPost[];
}) {
  const { locale, setLocale } = useLocale();
  const t = translations.blogPage;
  const rx = translations.readingUx;
  const activeSection = useActiveSection(post.sections.map((section) => section.id));
  const relatedContent = getRelatedForBlogPost(post);

  return (
    <article className="case-study case-study-hero">
      <ReadingProgressBar label={rx.progressLabel[locale]} />
      <header className="case-header article-header">
        <div className="container">
          <nav className="case-breadcrumb" aria-label="Breadcrumb">
            <Link href="/blog" className="text-link">
              {t.backToBlog[locale]}
            </Link>
          </nav>

          {/* Category & Bilingual Language Switcher */}
          <div className="article-header-top">
            <span className="blueprint-badge">{post.category[locale]}</span>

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

          <AnimatedWords className="article-title" text={post.title[locale]} />

          <AnimatedIntro className="article-summary">{post.summary[locale]}</AnimatedIntro>

          <div className="article-meta-bar">
            <div className="article-meta-details">
              <span>
                {t.by[locale]} <strong>{post.author}</strong>
              </span>
              <span className="article-meta-sep" aria-hidden="true">
                ·
              </span>
              <span>
                {t.publishedOn[locale]} {post.publishedDate}
              </span>
              <span className="article-meta-sep" aria-hidden="true">
                ·
              </span>
              <span>{post.readingTime[locale]}</span>
            </div>
            <div className="article-meta-tags">
              {post.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="container case-layout">
        <aside className="case-index" aria-label="Table of contents">
          <span className="mono">{locale === "en" ? "Table of Contents" : "Daftar Isi"}</span>
          {post.sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "location" : undefined}
              >
                {section.title[locale]}
              </a>
            );
          })}
        </aside>

        <div className="case-content">
          {post.sections.map((section) => (
            <section id={section.id} key={section.id} className="article-section">
              <h2>{section.title[locale]}</h2>

              {section.paragraphs[locale].map((para, pIdx) => (
                <p key={pIdx}>
                  <FormattedText content={para} />
                </p>
              ))}

              {section.diagram === "inference-pipeline" && (
                <InferencePipelineDiagram locale={locale} />
              )}

              {section.diagram === "inference-architecture" && (
                <InferenceArchitectureDiagram locale={locale} />
              )}

              {section.diagram === "complexity-growth" && (
                <ComplexityGrowthExplorer locale={locale} />
              )}

              {section.diagram === "buzzer-network-architecture" && (
                <BuzzerNetworkDiagram locale={locale} />
              )}

              {section.diagram === "lawful-interception-architecture" && (
                <LawfulInterceptionDiagram locale={locale} />
              )}

              {section.table && (
                <div className="article-table-wrapper">
                  <div className="article-table-container">
                    <table className="article-table">
                      <thead>
                        <tr>
                          {section.table.headers[locale].map((h, i) => (
                            <th key={i}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows[locale].map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>
                                <FormattedText content={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {section.table.caption && (
                    <p className="article-table-caption mono">{section.table.caption[locale]}</p>
                  )}
                </div>
              )}

              {section.callout && (
                <aside className="article-callout">
                  <p>
                    <FormattedText content={section.callout.text[locale]} />
                  </p>
                </aside>
              )}

              {section.code && (
                <CodeBlock
                  language={section.code.language}
                  snippet={section.code.snippet}
                  caption={section.code.caption?.[locale]}
                />
              )}

              {section.checklist && (
                <div className="article-checklist-card">
                  <h4>{locale === "en" ? "Verification Criteria:" : "Kriteria Verifikasi:"}</h4>
                  <ul className="article-checklist">
                    {section.checklist[locale].map((item, cIdx) => (
                      <li key={cIdx}>
                        <FormattedText content={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}

          {(relatedContent.projects.length > 0 || relatedContent.articles.length > 0) && (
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

              {relatedContent.articles.length > 0 && (
                <div className="related-crosslinks__group">
                  <h3>{rx.relatedNotes[locale]}</h3>
                  <div
                    className="article-grid"
                    style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
                  >
                    {relatedContent.articles.map((note) => (
                      <Link
                        key={note.slug}
                        href={`/engineering/${note.slug}`}
                        className="article-card article-card-interactive"
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        <p className="mono">/engineering/{note.slug}</p>
                        <h4 style={{ fontSize: "1.02rem", margin: "8px 0" }}>
                          {note.title[locale]}
                        </h4>
                        <p style={{ fontSize: "0.86rem", color: "var(--muted)" }}>
                          {note.excerpt[locale]}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div
              style={{ marginTop: "60px", paddingTop: "32px", borderTop: "1px solid var(--line)" }}
            >
              <h3 style={{ marginBottom: "20px" }}>{t.relatedArticles[locale]}</h3>
              <div
                className="article-grid"
                style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
              >
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="article-card article-card-interactive"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <p className="mono">/{rel.slug}</p>
                    <h4 style={{ fontSize: "1.05rem", margin: "8px 0" }}>{rel.title[locale]}</h4>
                    <p style={{ fontSize: "0.88rem", color: "var(--muted)" }}>
                      {rel.summary[locale]}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Bar */}
          <div
            style={{
              marginTop: "48px",
              paddingTop: "24px",
              borderTop: "1px solid var(--line)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <Link href="/blog" className="button button-secondary">
              {t.backToBlog[locale]}
            </Link>

            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <Link href="/projects" className="text-link">
                {locale === "en" ? "Explore Systems →" : "Jelajahi Sistem →"}
              </Link>
              <Link href="/engineering" className="text-link">
                {locale === "en" ? "Engineering Notes →" : "Catatan Rekayasa →"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
