export type SpecialisationId = "formulation-development" | "drug-discovery";

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface Specialisation {
  id: SpecialisationId;
  title: string;
  shortTitle: string;
  summary: string;
  focusAreas: string[];
}

export interface ResearchDomain {
  id: string;
  specialisationId: SpecialisationId;
  title: string;
  description: string;
  keyMethods: string[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  audience: string;
  academicIntegrityNote: string;
  specialisations: Specialisation[];
  navItems: NavItem[];
  footerLinks: {
    group: string;
    items: NavItem[];
  }[];
  coreTerminology: string[];
}
