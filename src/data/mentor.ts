export type MentorHighlightIconKey =
  | "compass"
  | "book-open"
  | "flask-conical"
  | "graduation-cap";

export interface MentorPillar {
  id: string;
  title: string;
  description: string;
  icon: MentorHighlightIconKey;
}

export interface MentorProfile {
  eyebrow: string;
  heading: string;
  introduction: string;
  description: string;
  /**
   * Optional verified local portrait path (e.g. "/images/mentor-portrait.jpg").
   * Leave as `null` until the mentor's actual professional photograph is supplied.
   */
  photoSrc: string | null;
  photoAlt: string;
  highlights: string[];
  bridgeSection: {
    heading: string;
    description: string;
    pillars: MentorPillar[];
  };
}

/**
 * Editable mentor profile data.
 * Only confirmed facts are included — do not add unverified names, qualifications,
 * years of experience, employers, university names, awards, or publications.
 */
export const mentorProfile: MentorProfile = {
  eyebrow: "About the Research Mentor",
  heading: "Industry Experience. Scientific Knowledge. Academic Mentorship.",
  introduction:
    "Pharmaceutical research mentorship focused on connecting scientific concepts, industry perspectives and academic project development.",
  description:
    "The mentor is a pharmaceutical Research and Development professional with confirmed areas of specialisation in Pharmaceutical Formulation Development and Drug Discovery. Through academic interactions and university guest lectures, he aims to help pharmacy students understand research concepts and navigate their final-year academic projects.",
  photoSrc: null,
  photoAlt: "Professional portrait of the PharmaMentor research mentor",
  highlights: [
    "Pharmaceutical Research & Development",
    "Pharmaceutical Formulation Development",
    "Drug Discovery",
    "Academic Guest Lectures",
    "Research Project Mentorship",
  ],
  bridgeSection: {
    heading: "Bridging Pharmaceutical Industry and Academic Research",
    description:
      "Helping students understand the relationship between pharmaceutical research concepts, scientific literature, formulation development and drug discovery.",
    pillars: [
      {
        id: "research-oriented-thinking",
        title: "Research-Oriented Thinking",
        description:
          "Structuring clear scientific questions, objectives, and logical reasoning for academic investigations.",
        icon: "compass",
      },
      {
        id: "scientific-literature-understanding",
        title: "Scientific Literature Understanding",
        description:
          "Reading published research critically, recognising methodology choices, and identifying study gaps.",
        icon: "book-open",
      },
      {
        id: "rd-perspectives",
        title: "Pharmaceutical R&D Perspectives",
        description:
          "Connecting classroom theory with practical formulation development and drug discovery workflows.",
        icon: "flask-conical",
      },
      {
        id: "academic-project-guidance",
        title: "Academic Project Guidance",
        description:
          "Supporting B.Pharm and M.Pharm students as they plan, evaluate, and document their own projects.",
        icon: "graduation-cap",
      },
    ],
  },
};
