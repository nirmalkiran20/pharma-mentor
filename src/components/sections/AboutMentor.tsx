import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FlaskConical,
  GraduationCap,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { mentorProfile, type MentorHighlightIconKey } from "@/data/mentor";
import {
  Badge,
  ButtonLink,
  Card,
  Container,
  Section,
  SectionHeading,
} from "@/components/ui";
import { cn } from "@/lib/cn";

const pillarIcons: Record<MentorHighlightIconKey, LucideIcon> = {
  compass: Compass,
  "book-open": BookOpen,
  "flask-conical": FlaskConical,
  "graduation-cap": GraduationCap,
};

export function AboutMentor() {
  return (
    <Section
      id="mentor"
      tone="surface"
      aria-labelledby="mentor-heading"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Portrait / Temporary Placeholder Column */}
          <div className="lg:col-span-5">
            <figure className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[1.5rem] border border-blue/15 bg-gradient-to-br from-blue-soft/50 via-transparent to-teal-soft/50"
              />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-canvas shadow-[var(--shadow-card)]">
                {mentorProfile.photoSrc ? (
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={mentorProfile.photoSrc}
                      alt={mentorProfile.photoAlt}
                      fill
                      sizes="(max-width: 1023px) 90vw, 40vw"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(40,120,181,0.08),transparent_70%)] px-6 py-10 text-center">
                    <div
                      aria-hidden="true"
                      className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-blue/35 bg-surface text-navy/60 shadow-sm"
                    >
                      <UserRound className="h-11 w-11" strokeWidth={1.5} />
                    </div>
                    <p className="mt-5 font-mono text-[11px] font-semibold tracking-[0.12em] text-blue uppercase">
                      Mentor Photograph Placeholder
                    </p>
                    <p className="mt-2 max-w-[26ch] text-xs leading-5 text-ink-muted">
                      Reserved for the mentor&apos;s verified professional
                      portrait once supplied.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      <Badge variant="blue">Formulation Development</Badge>
                      <Badge variant="teal">Drug Discovery</Badge>
                    </div>
                  </div>
                )}

                <figcaption className="border-t border-line bg-surface px-5 py-3.5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.1em] text-teal-dark uppercase">
                    Confirmed Specialisations
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-navy">
                    Pharmaceutical R&amp;D Mentorship
                  </p>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Profile Content Column */}
          <div className="lg:col-span-7">
            <SectionHeading
              id="mentor-heading"
              eyebrow={mentorProfile.eyebrow}
              title={mentorProfile.heading}
              description={mentorProfile.introduction}
            />

            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-secondary">
              {mentorProfile.description}
            </p>

            {/* Profile Highlights */}
            <div className="mt-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-ink-muted uppercase">
                Profile Highlights
              </p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {mentorProfile.highlights.map((highlight) => (
                  <li key={highlight}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3.5 py-1.5 text-xs font-medium text-navy sm:text-sm">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-teal-dark"
                        aria-hidden="true"
                      />
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <ButtonLink href="#booking" variant="primary" size="lg">
                Book Research Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Additional Subsection: Bridging Industry & Academic Research */}
        <div className="mt-16 border-t border-line pt-14 sm:mt-20 sm:pt-16">
          <div className="max-w-2xl">
            <h3 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {mentorProfile.bridgeSection.heading}
            </h3>
            <p className="mt-3 text-base leading-7 text-ink-secondary">
              {mentorProfile.bridgeSection.description}
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mentorProfile.bridgeSection.pillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.icon];
              const isTeal = index % 2 === 1;

              return (
                <Card
                  key={pillar.id}
                  padding="md"
                  interactive
                  className="border-line/90 bg-canvas/50 hover:bg-surface"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl",
                      isTeal
                        ? "bg-teal-soft text-teal-dark"
                        : "bg-blue-soft text-blue"
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <h4 className="mt-4 font-heading text-base font-bold leading-snug text-navy">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-ink-secondary">
                    {pillar.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
