import {
  ArrowRight,
  BarChart3,
  BookOpen,
  ClipboardList,
  Compass,
  FileText,
  FlaskConical,
  Microscope,
  Presentation,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { mentorshipServices, type ServiceIconKey } from "@/data/services";
import {
  Badge,
  ButtonLink,
  Card,
  Container,
  Section,
  SectionHeading,
} from "@/components/ui";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

const iconMap: Record<ServiceIconKey, LucideIcon> = {
  compass: Compass,
  "book-open": BookOpen,
  "clipboard-list": ClipboardList,
  "flask-conical": FlaskConical,
  microscope: Microscope,
  "bar-chart-3": BarChart3,
  "file-text": FileText,
  presentation: Presentation,
};

export function MentorshipServices() {
  return (
    <Section
      id="mentorship"
      tone="surface"
      aria-labelledby="mentorship-heading"
    >
      <Container>
        <SectionHeading
          id="mentorship-heading"
          eyebrow="Academic Research Support"
          title="Research Consultation & Academic Mentorship"
          description="Structured academic guidance to help pharmacy students understand pharmaceutical research concepts, develop research approaches and confidently navigate their final-year projects."
        />

        {/* Proposed Mentorship Service Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
          {mentorshipServices.map((service) => {
            const Icon = iconMap[service.icon];
            const isTeal = service.accent === "teal";

            return (
              <Card
                key={service.id}
                padding="md"
                interactive
                className="group border-line/90 bg-canvas/45 hover:bg-surface"
              >
                <div className="flex items-start gap-4">
                  <div
                    aria-hidden="true"
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
                      isTeal
                        ? "bg-teal-soft text-teal-dark group-hover:bg-teal group-hover:text-navy-dark"
                        : "bg-blue-soft text-blue group-hover:bg-blue group-hover:text-white"
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-ink-muted">
                        SERVICE {service.number}
                      </span>
                      <span className="text-[11px] font-medium text-ink-muted">
                        Proposed
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-navy">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-ink-secondary">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Scope & Confirmed Specialisations Clarification */}
        <div className="mt-8 rounded-2xl border border-line bg-canvas p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark"
                aria-hidden="true"
              />
              <p className="max-w-3xl text-xs leading-5 text-ink-secondary sm:text-sm sm:leading-6">
                <strong className="font-semibold text-navy">
                  Mentorship Scope:{" "}
                </strong>
                The cards above represent proposed mentorship service categories,
                not separate professional specialisations. Confirmed specialisations
                remain strictly{" "}
                <strong className="font-medium text-navy">
                  Pharmaceutical Formulation Development
                </strong>{" "}
                and{" "}
                <strong className="font-medium text-navy">Drug Discovery</strong>.
                Mentorship is advisory and educational only — laboratory
                experiments, student dissertations, and guaranteed project outcomes
                are not provided.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2 pl-8 lg:pl-0">
              {siteConfig.specialisations.map((spec) => (
                <Badge
                  key={spec.id}
                  variant={
                    spec.id === "formulation-development" ? "blue" : "teal"
                  }
                >
                  {spec.shortTitle}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Section CTA */}
        <div className="mt-10 flex justify-center">
          <ButtonLink href="#booking" variant="primary" size="lg">
            Book Research Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
