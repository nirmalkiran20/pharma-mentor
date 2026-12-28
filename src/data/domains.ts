import type { SpecialisationId } from "@/types/site";

export interface ResearchDomainItem {
  id: SpecialisationId;
  badgeLabel: string;
  badgeVariant: "blue" | "teal";
  title: string;
  description: string;
  concepts: string[];
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: "#topics";
}

/**
 * TEMPORARY IMAGE SOURCES:
 * Replace these remote Unsplash photographs with local pharmaceutical laboratory
 * photos saved in `public/images/` when available.
 */
export const researchDomains: ResearchDomainItem[] = [
  {
    id: "formulation-development",
    badgeLabel: "Confirmed Specialisation",
    badgeVariant: "blue",
    title: "Pharmaceutical Formulation Development",
    description:
      "Explore the science of developing and evaluating pharmaceutical dosage forms, including formulation design, excipient selection, drug release characteristics and formulation performance.",
    concepts: [
      "Dosage Form Development",
      "Preformulation Studies",
      "Excipient Compatibility",
      "Formulation Optimisation",
      "Dissolution Studies",
      "Formulation Evaluation",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1582560475093-ba66accbc424?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Laboratory scientist handling precision glassware and equipment during pharmaceutical testing",
    ctaLabel: "Explore Formulation Topics",
    ctaHref: "#topics",
  },
  {
    id: "drug-discovery",
    badgeLabel: "Confirmed Specialisation",
    badgeVariant: "teal",
    title: "Drug Discovery",
    description:
      "Understand the early stages of drug discovery, from identifying potential biological targets to exploring bioactive compounds and evaluating molecular interactions.",
    concepts: [
      "Drug Target Identification",
      "Molecular Docking",
      "Structure-Based Drug Design",
      "Lead Compound Identification",
      "Structure-Activity Relationship",
      "In-silico Drug Discovery",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1630959305790-4c956ce6c0b6?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Pharmaceutical researcher examining samples through a laboratory microscope",
    ctaLabel: "Explore Drug Discovery Topics",
    ctaHref: "#topics",
  },
];
