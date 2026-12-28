import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "PharmaMentor",
  tagline: "Pharmaceutical Research & Academic Project Mentorship",
  description:
    "Guidance on pharmaceutical research topic selection, methodology, experimental design, and one-to-one research consultation for B.Pharm and M.Pharm students.",
  audience: "B.Pharm and M.Pharm Students",
  academicIntegrityNote:
    "PharmaMentor provides academic guidance, research consultation, and methodology mentorship only. Students are expected to conduct their own literature review, experimental work, data analysis, and scientific documentation. Ready-made theses, dissertations, or research submissions are not provided.",
  specialisations: [
    {
      id: "formulation-development",
      title: "Pharmaceutical Formulation Development",
      shortTitle: "Formulation Development",
      summary:
        "Structured guidance on dosage form design, excipient selection, experimental design, and formulation evaluation methodologies.",
      focusAreas: [
        "Pre-formulation studies and excipient compatibility",
        "Experimental Design and optimisation strategies",
        "Formulation Evaluation parameters",
        "Scientific Documentation of batch trials",
      ],
    },
    {
      id: "drug-discovery",
      title: "Drug Discovery",
      shortTitle: "Drug Discovery",
      summary:
        "Academic mentorship supporting early-stage drug discovery workflows, literature review, and structured research methodology.",
      focusAreas: [
        "Target and lead identification concepts",
        "Structured Literature Review and gap analysis",
        "Research Methodology planning",
        "Critical evaluation of preclinical evidence",
      ],
    },
  ],
  navItems: [
    { label: "Domains", href: "#domains" },
    { label: "Topics", href: "#topics" },
    { label: "Mentorship", href: "#mentorship" },
    { label: "Mentor", href: "#mentor" },
    { label: "Resources", href: "#resources" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  footerLinks: [
    {
      group: "Research",
      items: [
        { label: "Research Domains", href: "#domains" },
        { label: "Project Topics", href: "#topics" },
        { label: "Research Resources", href: "#resources" },
      ],
    },
    {
      group: "Mentorship",
      items: [
        { label: "Academic Mentorship", href: "#mentorship" },
        { label: "Book Consultation", href: "#booking" },
        { label: "About the Mentor", href: "#mentor" },
      ],
    },
    {
      group: "Support",
      items: [
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ],
  coreTerminology: [
    "Formulation Development",
    "Drug Discovery",
    "Research Methodology",
    "Experimental Design",
    "Literature Review",
    "Scientific Documentation",
    "Research Consultation",
    "Formulation Evaluation",
  ],
};
