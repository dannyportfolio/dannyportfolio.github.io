"use client";

import { useMemo, useState } from "react";
import { AnimatedIntro, AnimatedWords } from "@/components/motion/animated-text";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/data/projects";
import { useLocale } from "@/context/locale-context";
import { translations } from "@/data/translations";
import {
  filterProjects,
  PROJECT_DOMAIN_OPTIONS,
  PROJECT_TECH_FILTERS,
  type ProjectDomainId,
  type ProjectTechFilter,
} from "@/lib/projects/filter-projects";

export function ProjectsPageContent() {
  const { locale } = useLocale();
  const t = translations.projectsPage;

  const [domain, setDomain] = useState<ProjectDomainId>("all");
  const [technology, setTechnology] = useState<ProjectTechFilter>("all");

  const filteredProjects = useMemo(
    () => filterProjects(projects, { domain, technology }),
    [domain, technology],
  );

  const hasActiveFilter = domain !== "all" || technology !== "all";

  function resetFilters() {
    setDomain("all");
    setTechnology("all");
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.eyebrow[locale]}</p>
          <AnimatedWords
            segments={[
              { text: t.titlePrefix[locale] },
              { text: t.titleEm[locale], accent: true, breakBefore: true },
            ]}
          />
          <AnimatedIntro>{t.description[locale]}</AnimatedIntro>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="projects-filter-panel" aria-label={t.domainFilterLabel[locale]}>
            <div className="projects-filter-group">
              <span className="mono projects-filter-label">{t.domainFilterLabel[locale]}</span>
              <div
                className="projects-filter-chips"
                role="group"
                aria-label={t.domainFilterLabel[locale]}
              >
                {PROJECT_DOMAIN_OPTIONS.map((option) => {
                  const isActive = domain === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setDomain(option.id)}
                      className={`projects-filter-chip${isActive ? " is-active" : ""}`}
                    >
                      {option.label[locale]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="projects-filter-group">
              <span className="mono projects-filter-label">{t.techFilterLabel[locale]}</span>
              <div
                className="projects-filter-chips"
                role="group"
                aria-label={t.techFilterLabel[locale]}
              >
                {PROJECT_TECH_FILTERS.map((tech) => {
                  const isActive = technology === tech;
                  return (
                    <button
                      key={tech}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setTechnology(tech)}
                      className={`projects-filter-chip${isActive ? " is-active" : ""}`}
                    >
                      {tech === "all" ? t.allTech[locale] : tech}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="projects-filter-status" aria-live="polite">
              <span className="mono">
                {t.showingCount[locale]} {filteredProjects.length} {t.ofCount[locale]}{" "}
                {projects.length} {t.systemsUnit[locale]}
              </span>
              {hasActiveFilter && (
                <button type="button" onClick={resetFilters} className="projects-filter-reset">
                  {t.resetFilters[locale]}
                </button>
              )}
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="projects-grid projects-grid-full">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="projects-empty-state">
              <p>{t.noMatchingProjects[locale]}</p>
              <button type="button" onClick={resetFilters} className="button button-secondary">
                {t.resetFilters[locale]}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
