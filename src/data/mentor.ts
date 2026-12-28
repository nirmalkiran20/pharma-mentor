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

export interface MentorProfessionalArea {
  id: string;
  title: string;
  sourceLabel: string;
  sourceType: "linkedin" | "confirmed" | "both";
}

export interface MentorProfile {
  name: string;
  roleDescriptor: string;
  linkedInUrl: string;
  eyebrow: string;
  heading: string;
  introduction: string;
  description: string;
  /**
   * Optional verified local portrait path (e.g. "/images/mentor-portrait.jpg").
   * Leave as `null` until Shivaji Bamne's actual professional photograph is supplied.
   */
  photoSrc: string | null;
  photoAlt: string;
  professionalAreas: MentorProfessionalArea[];
  industryExperience: {
    heading: string;
    description: string;
    organisationNote: string;
    educationNote: string;
  };
  highlights: string[];
  bridgeSection: {
    heading: string;
    description: string;
    pillars: MentorPillar[];
  };
}

/**
 * Editable mentor profile data for Shivaji Bamne.
 * Only profile-derived details and separately confirmed facts are included.
 * Do not invent degrees, qualifications, job designations, employment dates,
 * current employment status, awards, or unconfirmed publications.
 */
export const mentorProfile: MentorProfile = {
  name: "Shivaji Bamne",
  roleDescriptor: "Pharmaceutical Research & Development Professional",
  linkedInUrl: "https://www.linkedin.com/in/shivaji-bamne-25b534b/",
  eyebrow: "About the Research Mentor",
  heading: "Industry Experience. Scientific Knowledge. Academic Mentorship.",
  introduction:
    "Pharmaceutical research mentorship focused on connecting scientific concepts, industry perspectives and academic project development.",
  description:
    "Shivaji Bamne is a Pharmaceutical Research & Development Professional whose LinkedIn profile reflects experience in Formulation Development, Technology Transfer, and Product Lifecycle Management. Alongside these areas, Drug Discovery is retained as an additional specialisation separately confirmed for PharmaMentor. Through academic interactions and university guest lectures, he supports pharmacy students in understanding research concepts and navigating their final-year academic projects.",
  photoSrc: "/images/shivaji-bamne.png",
  photoAlt:
    "Shivaji Bamne – Pharmaceutical Research and Development Professional",
  professionalAreas: [
    {
      id: "formulation-development",
      title: "Pharmaceutical Formulation Development",
      sourceLabel: "LinkedIn Profile & Confirmed Specialisation",
      sourceType: "both",
    },
    {
      id: "technology-transfer",
      title: "Technology Transfer",
      sourceLabel: "From LinkedIn Profile",
      sourceType: "linkedin",
    },
    {
      id: "product-lifecycle-management",
      title: "Product Lifecycle Management",
      sourceLabel: "From LinkedIn Profile",
      sourceType: "linkedin",
    },
    {
      id: "drug-discovery",
      title: "Drug Discovery",
      sourceLabel: "Separately Confirmed Specialisation",
      sourceType: "confirmed",
    },
  ],
  industryExperience: {
    heading: "Pharmaceutical Industry Experience",
    description:
      "Profile-indicated experience spans Pharmaceutical Formulation Development, Technology Transfer, and Product Lifecycle Management — helping students connect laboratory concepts with structured pharmaceutical development workflows.",
    organisationNote:
      "LinkedIn profile reflects a professional association with IPCA Laboratories (Mumbai). Specific designation, employment dates, and current role status are not listed here pending confirmation.",
    educationNote:
      "Education history on LinkedIn includes Rajiv Gandhi University of Health Sciences (2002–2004). Specific degree details are omitted pending confirmation.",
  },
  highlights: [
    "Pharmaceutical Research & Development",
    "Pharmaceutical Formulation Development",
    "Technology Transfer",
    "Product Lifecycle Management",
    "Drug Discovery",
    "Academic Guest Lectures",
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
