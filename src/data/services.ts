export type ServiceIconKey =
  | "compass"
  | "book-open"
  | "clipboard-list"
  | "flask-conical"
  | "microscope"
  | "bar-chart-3"
  | "file-text"
  | "presentation";

export interface MentorshipService {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  accent: "blue" | "teal";
}

/**
 * Proposed academic mentorship service categories.
 * Note: Confirmed mentor specialisations are strictly Pharmaceutical Formulation
 * Development and Drug Discovery.
 */
export const mentorshipServices: MentorshipService[] = [
  {
    id: "research-topic-selection",
    number: "01",
    title: "Research Topic Selection",
    description:
      "Guidance in identifying relevant and academically suitable pharmaceutical research topics.",
    icon: "compass",
    accent: "blue",
  },
  {
    id: "scientific-literature-review",
    number: "02",
    title: "Scientific Literature Review",
    description:
      "Understanding published research, identifying research gaps and organising scientific references.",
    icon: "book-open",
    accent: "teal",
  },
  {
    id: "research-methodology-design",
    number: "03",
    title: "Research Methodology & Experimental Design",
    description:
      "Understanding research objectives, experimental approaches and study design.",
    icon: "clipboard-list",
    accent: "blue",
  },
  {
    id: "formulation-development-guidance",
    number: "04",
    title: "Pharmaceutical Formulation Development Guidance",
    description:
      "Academic discussion of formulation approaches, excipient selection and dosage form evaluation concepts.",
    icon: "flask-conical",
    accent: "blue",
  },
  {
    id: "drug-discovery-guidance",
    number: "05",
    title: "Drug Discovery Research Guidance",
    description:
      "Academic discussion of drug targets, molecular docking, lead identification and early-stage drug discovery concepts.",
    icon: "microscope",
    accent: "teal",
  },
  {
    id: "research-data-interpretation",
    number: "06",
    title: "Research Data Interpretation",
    description:
      "Understanding experimental observations, research results and scientific interpretation.",
    icon: "bar-chart-3",
    accent: "teal",
  },
  {
    id: "scientific-documentation-writing",
    number: "07",
    title: "Scientific Documentation & Technical Writing",
    description:
      "Guidance on research reports, scientific discussions, referencing and academic documentation.",
    icon: "file-text",
    accent: "blue",
  },
  {
    id: "presentation-viva-preparation",
    number: "08",
    title: "Research Presentation & Viva-Voce Preparation",
    description:
      "Preparing scientific presentations and communicating research findings.",
    icon: "presentation",
    accent: "teal",
  },
];
