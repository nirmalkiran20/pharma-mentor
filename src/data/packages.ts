export interface ConsultationPackage {
  id: "initial" | "detailed" | "extended";
  name: string;
  priceLabel: string;
  priceNote: string;
  duration: string;
  includes: string[];
  highlighted?: boolean;
}

/**
 * ILLUSTRATIVE PLACEHOLDER PRICING:
 * These consultation packages and prices are editable placeholders for layout
 * and discussion purposes. They are not approved final commercial rates.
 */
export const consultationPackages: ConsultationPackage[] = [
  {
    id: "initial",
    name: "Initial Research Consultation",
    priceLabel: "₹199",
    priceNote: "Illustrative price",
    duration: "20 minutes",
    includes: [
      "Research topic discussion",
      "Initial project direction",
      "Academic query clarification",
    ],
  },
  {
    id: "detailed",
    name: "Detailed Research Consultation",
    priceLabel: "₹399",
    priceNote: "Illustrative price",
    duration: "45 minutes",
    includes: [
      "Research methodology discussion",
      "Scientific literature discussion",
      "Research project planning",
    ],
    highlighted: true,
  },
  {
    id: "extended",
    name: "Extended Research Mentorship",
    priceLabel: "Custom",
    priceNote: "Illustrative — to be confirmed",
    duration: "To be discussed",
    includes: [
      "Multiple research consultations",
      "Project progress discussions",
      "Continued academic guidance",
    ],
  },
];
