import { AlertCircle } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui";
import { ResearchTopicsExplorer } from "./ResearchTopicsExplorer";

export function ResearchTopics() {
  return (
    <Section
      id="topics"
      tone="default"
      aria-labelledby="topics-heading"
    >
      <Container>
        <SectionHeading
          id="topics-heading"
          eyebrow="Research Topic Explorer"
          title="Explore Pharmaceutical Research Topics"
          description="Discover proposed research titles and explore potential research directions across pharmaceutical formulation development and drug discovery."
        />

        <ResearchTopicsExplorer />

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 text-xs leading-5 text-ink-secondary sm:items-center sm:text-sm">
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-blue sm:mt-0"
            aria-hidden="true"
          />
          <p>
            All titles above are{" "}
            <strong className="font-semibold text-navy">
              illustrative proposed research topics
            </strong>
            , not validated research proposals or guaranteed novel topics. Final
            research titles require a structured literature review, feasibility
            assessment, and academic supervisor approval.
          </p>
        </div>
      </Container>
    </Section>
  );
}
