import type { SpecialisationId } from "@/types/site";

export type TopicCategoryFilter = "all" | SpecialisationId;

export interface ResearchTopic {
  id: string;
  title: string;
  domainId: SpecialisationId;
  domainLabel: string;
  studyType: string;
  description: string;
  academicLevel: string;
  statusLabel: string;
}

export const topicCategoryOptions: Array<{
  id: TopicCategoryFilter;
  label: string;
}> = [
  { id: "all", label: "All Topics" },
  {
    id: "formulation-development",
    label: "Pharmaceutical Formulation Development",
  },
  { id: "drug-discovery", label: "Drug Discovery" },
];

/**
 * Illustrative proposed research titles for academic discussion and topic exploration.
 * Final titles require literature review, feasibility assessment, and supervisor approval.
 */
export const researchTopics: ResearchTopic[] = [
  {
    id: "sustained-release-tablets",
    title: "Formulation and Evaluation of Sustained-Release Tablets",
    domainId: "formulation-development",
    domainLabel: "Pharmaceutical Formulation Development",
    studyType: "Experimental Formulation Study",
    description:
      "An illustrative study framework exploring polymer matrix selection, tablet preparation, and in-vitro drug release profiling to understand extended-release dosage form behaviour.",
    academicLevel: "B.Pharm / M.Pharm",
    statusLabel: "Illustrative Proposed Topic",
  },
  {
    id: "topical-drug-delivery-system",
    title: "Development and Evaluation of a Topical Drug Delivery System",
    domainId: "formulation-development",
    domainLabel: "Pharmaceutical Formulation Development",
    studyType: "Dosage Form Development & Evaluation",
    description:
      "A proposed direction examining excipient compatibility, physicochemical characterisation, spreadability, and release considerations for semisolid or topical formulations.",
    academicLevel: "B.Pharm / M.Pharm",
    statusLabel: "Illustrative Proposed Topic",
  },
  {
    id: "fast-dissolving-tablets",
    title: "Formulation and Evaluation of Fast-Dissolving Tablets",
    domainId: "formulation-development",
    domainLabel: "Pharmaceutical Formulation Development",
    studyType: "Formulation Optimisation Study",
    description:
      "An exploratory topic focused on superdisintegrant screening, tablet disintegration time, wetting behaviour, and comparative dissolution evaluation parameters.",
    academicLevel: "B.Pharm / M.Pharm",
    statusLabel: "Illustrative Proposed Topic",
  },
  {
    id: "in-silico-screening-bioactive",
    title:
      "In-silico Screening of Bioactive Compounds Against Selected Drug Targets",
    domainId: "drug-discovery",
    domainLabel: "Drug Discovery",
    studyType: "Computational Screening Study",
    description:
      "An illustrative computational workflow introducing compound library curation, target preparation, and preliminary virtual screening concepts grounded in literature review.",
    academicLevel: "M.Pharm / Final-Year B.Pharm",
    statusLabel: "Illustrative Proposed Topic",
  },
  {
    id: "molecular-docking-lead-compounds",
    title: "Molecular Docking-Based Evaluation of Potential Lead Compounds",
    domainId: "drug-discovery",
    domainLabel: "Drug Discovery",
    studyType: "Molecular Modelling Study",
    description:
      "A proposed academic project exploring ligand-receptor binding interactions, scoring interpretation, and comparative docking analysis to support early-stage hypothesis generation.",
    academicLevel: "B.Pharm / M.Pharm",
    statusLabel: "Illustrative Proposed Topic",
  },
  {
    id: "structure-based-drug-design",
    title: "Structure-Based Drug Design: An Exploratory Study",
    domainId: "drug-discovery",
    domainLabel: "Drug Discovery",
    studyType: "Literature & Exploratory Design Study",
    description:
      "An introductory research direction examining binding-site architecture, structure-activity relationship principles, and foundational concepts in rational drug design.",
    academicLevel: "M.Pharm",
    statusLabel: "Illustrative Proposed Topic",
  },
];

export const TOPIC_SELECTION_EVENT = "pharmamentor:select-topic";
export const TOPIC_STORAGE_KEY = "pharmamentor_selected_topic";
