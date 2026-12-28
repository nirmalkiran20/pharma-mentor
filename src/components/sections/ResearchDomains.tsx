import Image from "next/image";
import { ArrowRight, FlaskConical, Info, Microscope } from "lucide-react";
import { researchDomains } from "@/data/domains";
import {
  Badge,
  ButtonLink,
  Card,
  Container,
  Section,
  SectionHeading,
} from "@/components/ui";

export function ResearchDomains() {
  return (
    <Section
      id="domains"
      tone="surface"
      aria-labelledby="domains-heading"
    >
      <Container>
        <SectionHeading
          id="domains-heading"
          eyebrow="Areas of Expertise"
          title="Pharmaceutical Research & Development Domains"
          description="Explore key pharmaceutical research areas and receive academic guidance in understanding scientific concepts, research approaches and project development."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {researchDomains.map((domain, index) => {
            const isFormulation = domain.id === "formulation-development";

            return (
              <Card
                key={domain.id}
                padding="none"
                interactive
                className="group flex flex-col overflow-hidden border-line/90"
              >
                {/* Pharmaceutical Laboratory Photography */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-navy-dark">
                  <Image
                    src={domain.imageSrc}
                    alt={domain.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-dark/65 via-navy-dark/15 to-transparent"
                  />

                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
                    <Badge
                      variant={domain.badgeVariant}
                      className="bg-surface/95 backdrop-blur-sm"
                    >
                      {isFormulation ? (
                        <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Microscope className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {domain.badgeLabel}
                    </Badge>

                    <span
                      aria-hidden="true"
                      className="rounded-md border border-white/20 bg-navy/70 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-teal backdrop-blur-sm"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Domain Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="font-heading text-2xl font-bold tracking-tight text-navy">
                    {domain.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-ink-secondary sm:text-base sm:leading-7">
                    {domain.description}
                  </p>

                  {/* Educational Research Concepts */}
                  <div className="mt-6 border-t border-line pt-5">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-ink-muted uppercase">
                      Relevant Educational Concepts
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {domain.concepts.map((concept) => (
                        <li key={concept}>
                          <Badge
                            variant="neutral"
                            className="bg-canvas font-medium text-ink-secondary transition-colors group-hover:border-blue/25"
                          >
                            {concept}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="mt-7 pt-1 lg:mt-auto lg:pt-7">
                    <ButtonLink
                      href={domain.ctaHref}
                      variant={isFormulation ? "primary" : "secondary"}
                      size="md"
                      className="w-full sm:w-auto"
                    >
                      {domain.ctaLabel}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </ButtonLink>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Scope Clarification Note */}
        <p className="mt-8 flex items-start gap-2.5 rounded-xl border border-line bg-canvas px-4 py-3 text-xs leading-5 text-ink-muted sm:items-center sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue sm:mt-0" aria-hidden="true" />
          <span>
            Listed concepts are educational research topics for academic study and
            project exploration. Confirmed mentor specialisations are strictly
            Pharmaceutical Formulation Development and Drug Discovery.
          </span>
        </p>
      </Container>
    </Section>
  );
}
