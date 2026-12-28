import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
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
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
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
                      Reserved for {mentorProfile.name}&apos;s verified
                      professional portrait once supplied.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      <Badge variant="blue">Formulation Development</Badge>
                      <Badge variant="teal">Drug Discovery</Badge>
                    </div>
                  </div>
                )}

                <figcaption className="border-t border-line bg-surface px-5 py-4">
                  <p className="font-heading text-base font-bold text-navy">
                    {mentorProfile.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-ink-secondary">
                    {mentorProfile.roleDescriptor}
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

            <div className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-line bg-canvas px-4 py-2.5">
              <span className="font-heading text-base font-bold text-navy">
                {mentorProfile.name}
              </span>
              <span aria-hidden="true" className="hidden h-4 w-px bg-line-strong sm:block" />
              <span className="text-sm font-medium text-blue-dark">
                {mentorProfile.roleDescriptor}
              </span>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-secondary">
              {mentorProfile.description}
            </p>

            {/* Professional Focus Areas — distinguishing LinkedIn vs Confirmed */}
            <div className="mt-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-ink-muted uppercase">
                Professional &amp; Research Focus Areas
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {mentorProfile.professionalAreas.map((area) => (
                  <div
                    key={area.id}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-canvas/70 px-3.5 py-3"
                  >
                    <CheckCircle2
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        area.sourceType === "confirmed"
                          ? "text-teal-dark"
                          : "text-blue"
                      )}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-5 text-navy">
                        {area.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-4 text-ink-muted">
                        {area.sourceLabel}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href="#booking" variant="primary" size="lg">
                Book Research Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <a
                href={mentorProfile.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-5 text-sm font-medium text-navy transition-colors hover:border-blue hover:bg-blue-soft/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-blue"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                View LinkedIn Profile
                <ExternalLink className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact Subsection: Pharmaceutical Industry Experience */}
        <div className="mt-14 rounded-2xl border border-line bg-canvas p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-blue uppercase">
                Background Overview
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl">
                {mentorProfile.industryExperience.heading}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-ink-secondary">
                {mentorProfile.industryExperience.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <Card padding="sm" className="border-line/90 bg-surface">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-soft text-blue"
                  >
                    <Building2 className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-heading text-sm font-bold text-navy">
                      IPCA Laboratories (Mumbai)
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-ink-secondary">
                      {mentorProfile.industryExperience.organisationNote}
                    </p>
                  </div>
                </div>
              </Card>

              <Card padding="sm" className="border-line/90 bg-surface">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal-dark"
                  >
                    <GraduationCap className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-heading text-sm font-bold text-navy">
                      Rajiv Gandhi University of Health Sciences (2002–2004)
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-ink-secondary">
                      {mentorProfile.industryExperience.educationNote}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Additional Subsection: Bridging Industry & Academic Research */}
        <div className="mt-14 border-t border-line pt-14 sm:mt-16 sm:pt-16">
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
