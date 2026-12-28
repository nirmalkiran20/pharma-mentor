export type PublicationVerificationStatus =
  | "pending_mentor_confirmation"
  | "confirmed";

export interface PublicationRecord {
  id: string;
  title: string;
  journal: string;
  year: number;
  doi: string;
  /**
   * Keep `published: false` and `verificationStatus: "pending_mentor_confirmation"`
   * until Shivaji Bamne explicitly confirms authorship.
   */
  verificationStatus: PublicationVerificationStatus;
  published: boolean;
  notes: string;
}

/**
 * Editable research publication records.
 * Unconfirmed records remain unpublished on the public website.
 */
export const publicationRecords: PublicationRecord[] = [
  {
    id: "jnr-2006-holarrhena-antidysenterica",
    title:
      "Anti-diabetic Activity of Holarrhena antidysenterica (Linn.) Wall, Bark on Alloxan Induced Diabetic Rats",
    journal: "Journal of Natural Remedies",
    year: 2006,
    doi: "10.18311/JNR/2006/275",
    verificationStatus: "pending_mentor_confirmation",
    published: false,
    notes:
      "Public research record lists Shivaji Bamne as a co-author. Held unpublished pending direct mentor confirmation of authorship.",
  },
];
