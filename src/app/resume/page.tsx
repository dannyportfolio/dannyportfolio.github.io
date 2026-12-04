import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { ResumePageContent } from "@/components/resume/resume-page-content";
import { SITE_URL } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "ATS-friendly, data-driven resume for Danial Fachrudin.",
  alternates: {
    canonical: "/resume/",
  },
  openGraph: {
    title: "Resume — Danial Fachrudin",
    description: "ATS-friendly, role-tailored engineering resume for Danial Fachrudin.",
    type: "website",
    url: `${SITE_URL}/resume/`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume — Danial Fachrudin",
    description: "ATS-friendly, role-tailored engineering resume for Danial Fachrudin.",
  },
};

export default function ResumePage() {
  return (
    <SiteShell>
      <Suspense fallback={null}>
        <ResumePageContent />
      </Suspense>
    </SiteShell>
  );
}
