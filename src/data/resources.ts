export type ResourceIconKey =
  | "book-open"
  | "clipboard-list"
  | "flask-conical"
  | "microscope"
  | "file-text"
  | "shield-check";

export interface ResearchResource {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: ResourceIconKey;
  accent: "blue" | "teal";
  ctaLabel: string;
  ctaHref: "#domains" | "#topics" | "#mentorship" | "#booking" | "#faq";
}

/**
 * Informative educational content previews.
 * No fake downloads or unverified external links are included.
 */
export const researchResources: ResearchResource[] = [
  {
    id: "literature-review-fundamentals",
    title: "Literature Review Fundamentals",
    category: "Research Foundations",
    description:
      "Learn how to read peer-reviewed articles critically, organise evidence systematically, and identify meaningful gaps before finalising a research topic.",
    icon: "book-open",
    accent: "blue",
    ctaLabel: "Discuss in Mentorship",
    ctaHref: "#mentorship",
  },
  {
    id: "research-methodology",
    title: "Research Methodology",
    category: "Experimental Design",
    description:
      "Understand how clear objectives, study parameters, controls, and structured experimental design support reliable pharmaceutical project outcomes.",
    icon: "clipboard-list",
    accent: "teal",
    ctaLabel: "Explore Mentorship Support",
    ctaHref: "#mentorship",
  },
  {
    id: "formulation-development-concepts",
    title: "Pharmaceutical Formulation Development Concepts",
    category: "Formulation Development",
    description:
      "Overview of preformulation considerations, excipient compatibility, dosage form selection, dissolution studies, and formulation evaluation basics.",
    icon: "flask-conical",
    accent: "blue",
    ctaLabel: "View Formulation Topics",
    ctaHref: "#topics",
  },
  {
    id: "drug-discovery-fundamentals",
    title: "Drug Discovery Fundamentals",
    category: "Drug Discovery",
    description:
      "Foundational overview of biological target concepts, lead compound screening, structure-activity relationships, and introductory in-silico approaches.",
    icon: "microscope",
    accent: "teal",
    ctaLabel: "View Drug Discovery Topics",
    ctaHref: "#topics",
  },
  {
    id: "scientific-writing-referencing",
    title: "Scientific Writing & Referencing",
    category: "Scientific Documentation",
    description:
      "Key principles for presenting experimental observations clearly, structuring academic discussions, and maintaining consistent scientific citations.",
    icon: "file-text",
    accent: "blue",
    ctaLabel: "Request Guidance",
    ctaHref: "#booking",
  },
  {
    id: "research-ethics-integrity",
    title: "Research Ethics & Academic Integrity",
    category: "Academic Standards",
    description:
      "Core expectations for original academic work, accurate data reporting, proper attribution, and supervisor approval throughout a student project.",
    icon: "shield-check",
    accent: "teal",
    ctaLabel: "Read Common Questions",
    ctaHref: "#faq",
  },
];
