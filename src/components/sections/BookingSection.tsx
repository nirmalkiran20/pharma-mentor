import { Container, Section, SectionHeading } from "@/components/ui";
import { BookingWorkspace } from "./BookingWorkspace";

export function BookingSection() {
  return (
    <Section
      id="booking"
      tone="tinted"
      aria-labelledby="booking-heading"
    >
      <Container>
        <SectionHeading
          id="booking-heading"
          eyebrow="Consultation Options"
          title="Research Consultation Packages"
          description="Explore illustrative consultation options and request a one-to-one academic discussion during available weekend sessions."
        />

        <BookingWorkspace />
      </Container>
    </Section>
  );
}
