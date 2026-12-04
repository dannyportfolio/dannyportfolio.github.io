"use client";

import { useEffect, useState } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { profile } from "@/data/profile";
import { useLocale } from "@/context/locale-context";
import { translations } from "@/data/translations";
import { copyTextToClipboard } from "@/lib/browser/clipboard";
import {
  buildInquiryBrief,
  buildInquiryMailto,
  type InquiryEngagement,
  type InquiryTimeline,
} from "@/lib/contact/inquiry";

type CopyState = "idle" | "copied" | "failed";

export function ContactSection() {
  const { locale } = useLocale();
  const t = translations.home;
  const c = translations.contactConversion;

  const [emailStatus, setEmailStatus] = useState<CopyState>("idle");
  const [briefStatus, setBriefStatus] = useState<CopyState>("idle");
  const [engagement, setEngagement] = useState<InquiryEngagement>("fulltime");
  const [timeline, setTimeline] = useState<InquiryTimeline>("quarter");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (emailStatus === "idle") return;
    const timer = window.setTimeout(() => setEmailStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [emailStatus]);

  useEffect(() => {
    if (briefStatus === "idle") return;
    const timer = window.setTimeout(() => setBriefStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [briefStatus]);

  const engagementLabel = c.engagements[engagement][locale];
  const timelineLabel = c.timelines[timeline][locale];

  const mailtoHref = buildInquiryMailto({
    email: profile.email,
    engagementLabel,
    timelineLabel,
    notes,
    locale,
  });

  async function handleCopyEmail() {
    const ok = await copyTextToClipboard(profile.email);
    setEmailStatus(ok ? "copied" : "failed");
  }

  async function handleCopyBrief() {
    const { subject, body } = buildInquiryBrief({
      engagementLabel,
      timelineLabel,
      notes,
      locale,
    });
    const ok = await copyTextToClipboard(`To: ${profile.email}\nSubject: ${subject}\n\n${body}`);
    setBriefStatus(ok ? "copied" : "failed");
  }

  return (
    <section id="contact" className="contact-section contact-story">
      <div className="container">
        <ScrollReveal className="contact-content reveal-subtle">
          <p className="eyebrow">{t.contactEyebrow[locale]}</p>
          <h2>
            {t.contactTitle[locale]}
            <br />
            <em>{t.contactTitleEm[locale]}</em>
          </h2>
          <p>{profile.availability[locale]}</p>
          <p>{profile.relocation[locale]}</p>

          {profile.contactLinks.length > 0 ? (
            <div className="contact-channels">
              {profile.contactLinks.map((link) => {
                const isExternal = link.href.startsWith("http");
                const subtitle =
                  link.type === "email"
                    ? t.contactEmailSubtitle[locale]
                    : link.type === "github"
                      ? t.contactGithubSubtitle[locale]
                      : link.type === "linkedin"
                        ? t.contactLinkedinSubtitle[locale]
                        : link.label;
                const ariaLabel =
                  link.type === "email"
                    ? `${link.label} ${profile.name} (${link.detail ?? profile.email})`
                    : `${link.label} — ${profile.name} (${locale === "en" ? "opens in a new tab" : "buka di tab baru"})`;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className="contact-channel"
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={ariaLabel}
                  >
                    <span className="contact-channel__icon" aria-hidden="true">
                      {link.type === "email" ? (
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
                          <path d="m3.5 6 6.5 4.75L16.5 6" />
                        </svg>
                      ) : link.type === "linkedin" ? (
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
                        </svg>
                      )}
                    </span>
                    <span className="contact-channel__body">
                      <span className="contact-channel__top">
                        <span className="contact-channel__label">{link.label}</span>
                        <span className="contact-channel__subtitle">{subtitle}</span>
                      </span>
                      <span
                        className="contact-channel__detail"
                        title={link.detail ?? link.href.replace(/^mailto:/, "")}
                      >
                        {link.detail ?? link.href.replace(/^mailto:/, "")}
                      </span>
                    </span>
                    <span className="contact-channel__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                );
              })}
            </div>
          ) : (
            <p className="muted" style={{ marginTop: "24px" }}>
              {t.contactEmpty[locale]}
            </p>
          )}

          <div className="contact-utility-bar">
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`contact-copy-btn${emailStatus === "copied" ? " is-copied" : ""}`}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="7" y="7" width="9.5" height="9.5" rx="2" />
                <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
              </svg>
              <span>
                {emailStatus === "copied"
                  ? c.copiedEmail[locale]
                  : emailStatus === "failed"
                    ? c.copyFailed[locale]
                    : c.copyEmail[locale]}
              </span>
              <span className="mono">{profile.email}</span>
            </button>
            <span className="sr-only" aria-live="polite">
              {emailStatus === "copied"
                ? c.copiedAnnouncement[locale]
                : emailStatus === "failed"
                  ? c.copyFailedAnnouncement[locale]
                  : ""}
            </span>
          </div>

          <div className="inquiry-builder" aria-label={c.builderEyebrow[locale]}>
            <div className="inquiry-builder__header">
              <span className="mono">{c.builderEyebrow[locale]}</span>
              <h3>{c.builderTitle[locale]}</h3>
            </div>

            <div className="inquiry-builder__grid">
              <div className="inquiry-builder__group">
                <span className="inquiry-builder__label" id="inquiry-engagement-label">
                  {c.engagementLabel[locale]}
                </span>
                <div
                  className="inquiry-options"
                  role="radiogroup"
                  aria-labelledby="inquiry-engagement-label"
                >
                  {(["fulltime", "contract", "architecture"] as const).map((item) => {
                    const isSelected = engagement === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setEngagement(item)}
                        className={`inquiry-option${isSelected ? " is-active" : ""}`}
                      >
                        <span className="inquiry-option__dot" aria-hidden="true" />
                        <span>{c.engagements[item][locale]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="inquiry-builder__group">
                <span className="inquiry-builder__label" id="inquiry-timeline-label">
                  {c.timelineLabel[locale]}
                </span>
                <div
                  className="inquiry-options"
                  role="radiogroup"
                  aria-labelledby="inquiry-timeline-label"
                >
                  {(["immediate", "quarter", "exploratory"] as const).map((item) => {
                    const isSelected = timeline === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setTimeline(item)}
                        className={`inquiry-option${isSelected ? " is-active" : ""}`}
                      >
                        <span className="inquiry-option__dot" aria-hidden="true" />
                        <span>{c.timelines[item][locale]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="inquiry-builder__notes">
              <label htmlFor="inquiry-notes" className="inquiry-builder__label">
                {c.notesLabel[locale]}
              </label>
              <input
                id="inquiry-notes"
                type="text"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder={c.notesPlaceholder[locale]}
                className="inquiry-builder__input"
                maxLength={240}
              />
            </div>

            <div className="inquiry-builder__actions">
              <a href={mailtoHref} className="button button-primary">
                {c.openEmailDraft[locale]} →
              </a>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="button inquiry-secondary-btn"
              >
                {briefStatus === "copied"
                  ? c.copiedBrief[locale]
                  : briefStatus === "failed"
                    ? c.copyFailed[locale]
                    : c.copyBrief[locale]}
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
