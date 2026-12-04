"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/locale-context";
import { translations } from "@/data/translations";
import { copyTextToClipboard } from "@/lib/browser/clipboard";

type CopyStatus = "idle" | "copied" | "failed";

export function CodeBlock({
  language,
  snippet,
  caption,
}: {
  language: string;
  snippet: string;
  caption?: string;
}) {
  const { locale } = useLocale();
  const t = translations.readingUx;
  const [status, setStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 1800);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    const ok = await copyTextToClipboard(snippet);
    setStatus(ok ? "copied" : "failed");
  }

  return (
    <div className="article-code-block">
      <div className="article-code-header">
        <div className="article-code-meta">
          <span>{language.toUpperCase()}</span>
          {caption && <span className="article-code-caption">{caption}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`article-code-copy${status === "copied" ? " is-copied" : ""}`}
          aria-label={t.copyCodeAria[locale]}
        >
          {status === "copied"
            ? t.copiedCode[locale]
            : status === "failed"
              ? t.copyFailed[locale]
              : t.copyCode[locale]}
        </button>
      </div>
      <pre className="article-code-pre">
        <code>{snippet}</code>
      </pre>
    </div>
  );
}
