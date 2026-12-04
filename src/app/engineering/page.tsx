import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { EngineeringPageContent } from "@/components/engineering/engineering-page-content";
import { SITE_URL } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Engineering Notes & Algorithm Complexity",
  description:
    "Interactive algorithm complexity reference, system architecture principles, and practical backend engineering notes by Danial Fachrudin.",
  alternates: {
    canonical: "/engineering/",
  },
  openGraph: {
    title: "Engineering Notes & Algorithm Complexity — Danial Fachrudin",
    description:
      "Interactive algorithm complexity reference, system architecture principles, and practical backend engineering notes.",
    type: "website",
    url: `${SITE_URL}/engineering/`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Notes & Algorithm Complexity — Danial Fachrudin",
    description:
      "Interactive algorithm complexity reference, system architecture principles, and practical backend engineering notes.",
  },
};

export default function EngineeringPage() {
  return (
    <SiteShell>
      <EngineeringPageContent />
    </SiteShell>
  );
}
