"use client";

import { useEffect, useMemo, useState } from "react";
import type { Project } from "@/data/projects";
import { useLocale } from "@/context/locale-context";
import { translations } from "@/data/translations";
import { SystemArchitecture, type ArchitectureNode } from "./system-architecture";

type ResilienceMode = "normal" | "failure" | "recovery";

function getNodeType(id: string): ArchitectureNode["type"] {
  if (
    id.includes("client") ||
    id.includes("browser") ||
    id.includes("discovery") ||
    id.includes("intake") ||
    id.includes("brand") ||
    id.includes("search")
  ) {
    return "client";
  }
  if (
    id.includes("api") ||
    id.includes("quote") ||
    id.includes("spec") ||
    id.includes("fsm") ||
    id.includes("state")
  ) {
    return "api";
  }
  if (
    id.includes("idempotency") ||
    id.includes("auth") ||
    id.includes("rbac") ||
    id.includes("gateway") ||
    id.includes("proxy") ||
    id.includes("bff")
  ) {
    return "service";
  }
  if (id.includes("cache") || id.includes("lead")) {
    return "cache";
  }
  if (
    id.includes("database") ||
    id.includes("postgres") ||
    id.includes("ledger") ||
    id.includes("storage") ||
    id.includes("order")
  ) {
    return "database";
  }
  if (id.includes("queue") || id.includes("procurement") || id.includes("webhook")) {
    return "queue";
  }
  if (id.includes("worker") || id.includes("production") || id.includes("tracking")) {
    return "worker";
  }
  return "observability";
}

export function CaseStudyJourney({ project }: { project: Project }) {
  const { locale } = useLocale();
  const t = translations.caseStudyExplorer;
  const steps = useMemo(() => project.architectureSteps || [], [project.architectureSteps]);
  const scenarios = useMemo(() => project.resilienceScenarios || [], [project.resilienceScenarios]);

  const [active, setActive] = useState(steps[0]?.id || "");
  const [mode, setMode] = useState<ResilienceMode>("normal");
  const [activeScenarioId, setActiveScenarioId] = useState(scenarios[0]?.id || "");

  const projectNodes: ArchitectureNode[] = useMemo(
    () =>
      steps.map((step) => ({
        id: step.id,
        label: step.label[locale],
        type: getNodeType(step.id),
      })),
    [steps, locale],
  );

  useEffect(() => {
    if (steps.length === 0) return;
    const elements = steps
      .map((item) => document.getElementById(`journey-${item.id}`))
      .filter((item): item is HTMLElement => Boolean(item));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActive(visible.target.id.replace("journey-", ""));
        }
      },
      {
        rootMargin: "-35% 0px -40% 0px",
        threshold: [0.2, 0.5, 0.8],
      },
    );

    elements.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, [steps]);

  if (steps.length === 0) {
    return null;
  }

  const activeScenario =
    scenarios.find((item) => item.id === activeScenarioId) ?? scenarios[0] ?? null;

  function focusStage(stepId: string) {
    setActive(stepId);
    const el = document.getElementById(`journey-${stepId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function handleSelectScenario(scenarioId: string, stepId: string) {
    setActiveScenarioId(scenarioId);
    setActive(stepId);
  }

  return (
    <>
      <div className="case-journey">
        <div className="case-journey-visual">
          <SystemArchitecture
            nodes={projectNodes}
            activeNode={active || steps[0]?.id}
            variant="journey"
            onNodeClick={focusStage}
          />
        </div>

        <div className="case-journey-steps">
          {steps.map((item, index) => (
            <article
              key={item.id}
              id={`journey-${item.id}`}
              className={active === item.id ? "is-active" : ""}
            >
              <span className="mono">
                {locale === "en" ? "STAGE" : "TAHAP"} {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.label[locale]}</h3>
              <p>{item.description[locale]}</p>
            </article>
          ))}
        </div>
      </div>

      {scenarios.length > 0 && activeScenario && (
        <div className="resilience-explorer" aria-label={t.eyebrow[locale]}>
          <div className="resilience-explorer__header">
            <div>
              <p className="eyebrow">{t.eyebrow[locale]}</p>
              <h3>{t.title[locale]}</h3>
            </div>
            <div className="resilience-mode-tabs" role="tablist" aria-label={t.eyebrow[locale]}>
              {(
                [
                  { id: "normal", label: t.modeNormal[locale] },
                  { id: "failure", label: t.modeFailure[locale] },
                  { id: "recovery", label: t.modeRecovery[locale] },
                ] as const
              ).map((tab) => {
                const isSelected = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setMode(tab.id)}
                    className={`resilience-mode-tab${isSelected ? " is-active" : ""}`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="resilience-scenario-tabs" role="group" aria-label={t.title[locale]}>
            {scenarios.map((scenario) => {
              const isSelected = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectScenario(scenario.id, scenario.stepId)}
                  className={`resilience-scenario-btn${isSelected ? " is-active" : ""}`}
                >
                  {scenario.title[locale]}
                </button>
              );
            })}
          </div>

          <div className={`resilience-detail-card resilience-detail-card--${mode}`} role="tabpanel">
            <div className="resilience-detail-meta">
              <span className="mono">
                {t.affectedStage[locale]}:{" "}
                {steps.find((s) => s.id === activeScenario.stepId)?.label[locale] ??
                  activeScenario.stepId}
              </span>
            </div>
            <p className="resilience-detail-copy">
              {mode === "normal"
                ? activeScenario.normalExecution[locale]
                : mode === "failure"
                  ? activeScenario.failureScenario[locale]
                  : activeScenario.recoveryStrategy[locale]}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
