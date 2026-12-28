import type { Metadata } from "next";
import { mentorProfile } from "@/data/mentor";
import { siteConfig } from "@/data/site";

/**
 * Production site URL driven by `NEXT_PUBLIC_SITE_URL` environment variable.
 * Configure `NEXT_PUBLIC_SITE_URL` in Vercel (e.g. "https://your-domain.com")
 * so canonical URLs, Open Graph URLs, sitemap.xml, and robots.txt resolve cleanly.
 */
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const SITE_URL = rawSiteUrl
  ? rawSiteUrl.replace(/\/+$/, "")
  : null;

export const siteMetadata: Metadata = {
  ...(SITE_URL
    ? {
        metadataBase: new URL(SITE_URL),
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "PharmaMentor",
    "pharmaceutical research mentorship",
    "B.Pharm project guidance",
    "M.Pharm research topics",
    "Formulation Development",
    "Drug Discovery",
    "Research Methodology",
    "Experimental Design",
    "Literature Review",
    "Scientific Documentation",
    "Research Consultation",
    "Formulation Evaluation",
  ],
  applicationName: siteConfig.name,
  category: "education",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    ...(SITE_URL ? { url: SITE_URL } : {}),
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

/**
 * Generates Schema.org JSON-LD structured data using only confirmed facts
 * and profile-indicated descriptors (no unverified degrees, titles, or publications).
 */
export function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: siteConfig.name,
        description: siteConfig.description,
        ...(SITE_URL ? { url: SITE_URL } : {}),
        knowsAbout: siteConfig.specialisations.map((s) => s.title),
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student",
          audienceType: siteConfig.audience,
        },
      },
      {
        "@type": "Person",
        name: mentorProfile.name,
        description:
          "Pharmaceutical Research & Development Professional with focus areas in Pharmaceutical Formulation Development, Technology Transfer, Product Lifecycle Management, and Drug Discovery.",
        sameAs: [mentorProfile.linkedInUrl],
        knowsAbout: mentorProfile.professionalAreas.map((area) => area.title),
      },
    ],
  };
}
