import { Container, Section, SectionHeading } from "@/components/ui";
import { FaqAccordion } from "./FaqAccordion";

export function FAQ() {
  return (
    <Section
      id="faq"
      tone="surface"
      aria-labelledby="faq-heading"
    >
      <Container size="narrow">
        <SectionHeading
          id="faq-heading"
          eyebrow="Student Support"
          title="Frequently Asked Questions"
          description="Clear answers on mentorship scope, weekend consultation requests, and academic integrity expectations for pharmacy students."
          align="center"
        />

        <FaqAccordion />
      </Container>
    </Section>
  );
}
