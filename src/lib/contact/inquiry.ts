export type InquiryEngagement = "fulltime" | "contract" | "architecture";
export type InquiryTimeline = "immediate" | "quarter" | "exploratory";

export function buildInquiryBrief({
  engagementLabel,
  timelineLabel,
  notes,
  locale,
}: {
  engagementLabel: string;
  timelineLabel: string;
  notes?: string;
  locale: "en" | "id";
}): { subject: string; body: string } {
  const cleanNotes = notes?.trim() ?? "";

  if (locale === "id") {
    const subject = `[Pertanyaan] ${engagementLabel} — Danial Fachrudin`;
    const lines = [
      "Halo Danial,",
      "",
      `Jenis kebutuhan: ${engagementLabel}`,
      `Jadwal / ketersediaan: ${timelineLabel}`,
      cleanNotes ? `Konteks / fokus: ${cleanNotes}` : null,
      "",
      "Salam,",
    ].filter((line): line is string => line !== null);

    return { subject, body: lines.join("\n") };
  }

  const subject = `[Inquiry] ${engagementLabel} — Danial Fachrudin`;
  const lines = [
    "Hi Danial,",
    "",
    `Engagement type: ${engagementLabel}`,
    `Timeline: ${timelineLabel}`,
    cleanNotes ? `Context / role focus: ${cleanNotes}` : null,
    "",
    "Best regards,",
  ].filter((line): line is string => line !== null);

  return { subject, body: lines.join("\n") };
}

export function buildInquiryMailto({
  email,
  engagementLabel,
  timelineLabel,
  notes,
  locale,
}: {
  email: string;
  engagementLabel: string;
  timelineLabel: string;
  notes?: string;
  locale: "en" | "id";
}): string {
  const { subject, body } = buildInquiryBrief({
    engagementLabel,
    timelineLabel,
    notes,
    locale,
  });

  const params = new URLSearchParams({ subject, body });
  return `mailto:${email}?${params.toString().replaceAll("+", "%20")}`;
}
