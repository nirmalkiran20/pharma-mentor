export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "who-can-request",
    question: "Who can request pharmaceutical research mentorship?",
    answer:
      "Pharmacy students seeking academic guidance to understand research concepts, evaluate potential project directions, or clarify methodology questions can submit a consultation request. Mentorship is primarily tailored for B.Pharm and M.Pharm students.",
  },
  {
    id: "bpharm-mpharm-guidance",
    question: "Do you provide guidance for B.Pharm and M.Pharm projects?",
    answer:
      "Yes. Academic mentorship is designed to help both B.Pharm and M.Pharm students navigate topic exploration, scientific literature review, experimental design understanding, and scientific documentation for their own projects.",
  },
  {
    id: "customised-topic",
    question: "Can I request a customised pharmaceutical research topic?",
    answer:
      "Yes. You can discuss your academic interests, available institutional facilities, and programme requirements to explore potential research directions. Final research titles always require a thorough literature review, feasibility assessment, and approval from your academic supervisor.",
  },
  {
    id: "formulation-development",
    question: "Do you provide guidance in Formulation Development?",
    answer:
      "Yes. Pharmaceutical Formulation Development is a confirmed area of specialisation. Mentorship covers academic discussions around preformulation, excipient selection, dosage form design, dissolution concepts, and formulation evaluation.",
  },
  {
    id: "drug-discovery",
    question: "Do you provide guidance in Drug Discovery?",
    answer:
      "Yes. Drug Discovery is a confirmed area of specialisation. Mentorship supports academic discussions covering early-stage discovery workflows, biological targets, lead compound exploration, structure-activity concepts, and literature review.",
  },
  {
    id: "weekend-availability",
    question: "Are consultations available on Saturdays and Sundays?",
    answer:
      "Consultation requests are accepted for Saturday and Sunday sessions. Submitting a request does not automatically confirm a slot — the exact weekend date and time are confirmed by the mentor after reviewing your enquiry.",
  },
  {
    id: "online-consultations",
    question: "Are consultations conducted online?",
    answer:
      "The consultation mode and schedule are not pre-confirmed on this website. The preferred format (such as online discussion or another mutually agreed option) and exact timing will be confirmed directly during the booking review.",
  },
  {
    id: "confirm-booking",
    question: "How can I confirm my consultation booking?",
    answer:
      "Use the weekend booking request form to prepare and send your enquiry with your preferred day, time, and research query. Your consultation is considered confirmed only after the mentor reviews the request and directly confirms the schedule with you.",
  },
  {
    id: "complete-projects",
    question: "Do you prepare complete research projects or dissertations?",
    answer:
      "No. PharmaMentor strictly upholds academic integrity. Ready-made theses, dissertations, laboratory data, or complete project submissions are not provided. Guidance is strictly advisory so students can conduct, analyse, and document their own work.",
  },
  {
    id: "multiple-sessions",
    question: "Can I request multiple research consultation sessions?",
    answer:
      "Yes. Students who need ongoing academic guidance across different stages of their project — from literature review to data interpretation and documentation — can select the Extended Research Mentorship option to discuss a custom multi-session arrangement.",
  },
];
