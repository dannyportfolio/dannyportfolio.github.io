"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/context/locale-context";
import { publishedBlogPosts } from "@/data/blog";
import { publishedEngineeringArticles } from "@/data/engineering";
import { projects } from "@/data/projects";
import { roleIds, rolePresets } from "@/data/resume/role-presets";
import { translations } from "@/data/translations";
import {
  isTheme,
  readStorageItem,
  THEME_STORAGE_KEY,
  writeStorageItem,
} from "@/lib/browser/storage";

type PaletteItem = {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  keywords: string;
  onSelect: () => void;
};

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const router = useRouter();
  const { locale, toggleLocale } = useLocale();
  const t = translations.commandPalette;
  const nav = translations.nav;

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const frame = window.requestAnimationFrame(() => {
        setQuery("");
        setActiveIndex(0);
        inputRef.current?.focus();
      });
      return () => {
        window.cancelAnimationFrame(frame);
        document.body.style.overflow = prevOverflow;
      };
    } else if (lastFocusedRef.current) {
      const target = lastFocusedRef.current;
      lastFocusedRef.current = null;
      window.requestAnimationFrame(() => target.focus?.());
    }
  }, [open]);

  const items: PaletteItem[] = useMemo(() => {
    const navigate = (href: string) => {
      onOpenChange(false);
      router.push(href);
    };

    const toggleTheme = () => {
      const stored = readStorageItem(THEME_STORAGE_KEY);
      const current = isTheme(stored)
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      const nextTheme = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      writeStorageItem(THEME_STORAGE_KEY, nextTheme);
      onOpenChange(false);
    };

    const basePages: PaletteItem[] = [
      {
        id: "page-home",
        group: t.groups.navigation[locale],
        title: nav.home[locale],
        subtitle: "/",
        keywords: "home overview portfolio",
        onSelect: () => navigate("/"),
      },
      {
        id: "page-projects",
        group: t.groups.navigation[locale],
        title: nav.projects[locale],
        subtitle: "/projects",
        keywords: "projects systems filter catalog",
        onSelect: () => navigate("/projects"),
      },
      {
        id: "page-engineering",
        group: t.groups.navigation[locale],
        title: nav.engineering[locale],
        subtitle: "/engineering",
        keywords: "engineering notes complexity handbook",
        onSelect: () => navigate("/engineering"),
      },
      {
        id: "page-blog",
        group: t.groups.navigation[locale],
        title: nav.blog[locale],
        subtitle: "/blog",
        keywords: "blog articles rss writing",
        onSelect: () => navigate("/blog"),
      },
      {
        id: "page-journey",
        group: t.groups.navigation[locale],
        title: nav.journey[locale],
        subtitle: "/journey",
        keywords: "journey story chapter 2021",
        onSelect: () => navigate("/journey"),
      },
      {
        id: "page-contact",
        group: t.groups.navigation[locale],
        title: nav.contact[locale],
        subtitle: "/#contact",
        keywords: "contact email inquiry hire",
        onSelect: () => navigate("/#contact"),
      },
    ];

    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `proj-${project.slug}`,
      group: t.groups.projects[locale],
      title: project.name,
      subtitle: project.category[locale],
      keywords: `${project.slug} ${project.technologies.join(" ")} ${project.domain}`,
      onSelect: () => navigate(`/case-studies/${project.slug}`),
    }));

    const resumeItems: PaletteItem[] = roleIds.map((roleId) => {
      const preset = rolePresets[roleId];
      return {
        id: `resume-${roleId}`,
        group: t.groups.resume[locale],
        title: `${nav.resume[locale]} · ${preset.label}`,
        subtitle: preset.tagline,
        keywords: `resume cv ats ${preset.label} ${preset.focus.join(" ")}`,
        onSelect: () => navigate(`/resume?role=${roleId}`),
      };
    });

    const articleItems: PaletteItem[] = [
      ...publishedEngineeringArticles.map((article) => ({
        id: `eng-${article.slug}`,
        group: t.groups.articles[locale],
        title: article.title[locale],
        subtitle: `/engineering/${article.slug}`,
        keywords: `${article.topics.join(" ")} engineering note`,
        onSelect: () => navigate(`/engineering/${article.slug}`),
      })),
      ...publishedBlogPosts.map((post) => ({
        id: `blog-${post.slug}`,
        group: t.groups.articles[locale],
        title: post.title[locale],
        subtitle: `/blog/${post.slug}`,
        keywords: `${post.category[locale]} ${post.tags.join(" ")}`,
        onSelect: () => navigate(`/blog/${post.slug}`),
      })),
    ];

    const actionItems: PaletteItem[] = [
      {
        id: "action-locale",
        group: t.groups.actions[locale],
        title: locale === "en" ? "Switch language to Bahasa Indonesia" : "Ganti bahasa ke English",
        subtitle: "EN / ID",
        keywords: "language locale indonesian english",
        onSelect: () => {
          toggleLocale();
          onOpenChange(false);
        },
      },
      {
        id: "action-theme",
        group: t.groups.actions[locale],
        title: locale === "en" ? "Toggle light / dark color theme" : "Ganti tema terang / gelap",
        subtitle: "Theme",
        keywords: "theme dark light mode appearance",
        onSelect: toggleTheme,
      },
    ];

    return [...basePages, ...projectItems, ...resumeItems, ...articleItems, ...actionItems];
  }, [locale, nav, onOpenChange, router, t, toggleLocale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q),
      )
      .slice(0, 14);
  }, [items, query]);

  if (!open) return null;

  const boundedIndex = filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onOpenChange(false);
      return;
    }
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter" && boundedIndex >= 0) {
      event.preventDefault();
      filtered[boundedIndex]?.onSelect();
    }
  }

  return (
    <div
      className="command-palette-backdrop"
      onClick={() => onOpenChange(false)}
      onKeyDown={handleKeyDown}
    >
      <div
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label={t.triggerAria[locale]}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="command-palette__header">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder={t.placeholder[locale]}
            aria-label={t.placeholder[locale]}
            className="command-palette__input"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="command-palette__esc mono"
            aria-label={t.closeAria[locale]}
          >
            ESC
          </button>
        </div>

        <div className="command-palette__results" role="listbox">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const isActive = idx === boundedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.onSelect}
                  className={`command-palette__item${isActive ? " is-active" : ""}`}
                >
                  <div className="command-palette__item-main">
                    <span className="command-palette__item-title">{item.title}</span>
                    <span className="command-palette__item-sub">{item.subtitle}</span>
                  </div>
                  <span className="mono command-palette__item-group">{item.group}</span>
                </button>
              );
            })
          ) : (
            <p className="command-palette__empty">{t.noResults[locale]}</p>
          )}
        </div>
      </div>
    </div>
  );
}
