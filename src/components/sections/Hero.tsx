import Image from "next/image";
import { ArrowRight, BookOpen, FlaskConical, Microscope } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ButtonLink, Card, Container, Section } from "@/components/ui";

/**
 * TEMPORARY IMAGE SOURCE:
 * Replace this remote Unsplash photograph with a local pharmaceutical laboratory
 * photo saved in `public/images/` (for example `/images/hero-pharma-lab.jpg`).
 */
const HERO_IMAGE_SRC =
  "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?auto=format&fit=crop&w=1400&q=85";

export function Hero() {
  return (
    <Section
      tone="default"
      spacing="default"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line/70 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle scientific backdrop wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(ellipse_60%_50%_at_75%_20%,rgba(40,120,181,0.08),transparent_70%),radial-gradient(ellipse_50%_40%_at_15%_80%,rgba(32,163,158,0.07),transparent_70%)]"
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 animate-[var(--animate-fade-up)]">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-teal/25 bg-teal-soft/80 px-3.5 py-1.5 font-mono text-[10px] leading-tight font-semibold tracking-[0.1em] text-teal-dark uppercase sm:gap-2.5 sm:text-[11px] sm:tracking-[0.12em]">
              <Microscope className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Pharmaceutical Research &amp; Development</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-6 font-heading text-3xl font-bold tracking-[-0.03em] text-navy sm:text-5xl sm:leading-[1.08] lg:text-[3.35rem]"
            >
              Advancing Pharmaceutical Research Through Scientific Guidance.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
              Academic research mentorship for pharmacy students, with focused
              guidance in Pharmaceutical Formulation Development and Drug
              Discovery.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <ButtonLink href="#domains" variant="primary" size="lg">
                Explore Research Areas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#booking" variant="outline" size="lg">
                Book Research Consultation
              </ButtonLink>
            </div>

            {/* Confirmed Specialisation Highlights */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {siteConfig.specialisations.map((spec, index) => (
                <Card
                  key={spec.id}
                  padding="sm"
                  interactive
                  className="border-line/90 bg-surface/95"
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={
                        index === 0
                          ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-soft text-blue"
                          : "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal-dark"
                      }
                    >
                      {index === 0 ? (
                        <FlaskConical className="h-4 w-4" strokeWidth={2} />
                      ) : (
                        <BookOpen className="h-4 w-4" strokeWidth={2} />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.1em] text-ink-muted uppercase">
                        Confirmed Specialisation
                      </p>
                      <h2 className="mt-0.5 font-heading text-sm font-semibold leading-5 text-navy sm:text-[15px]">
                        {spec.title}
                      </h2>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Genuine Pharmaceutical Laboratory Photography Column */}
          <div className="lg:col-span-5 animate-[var(--animate-fade-up)]">
            <figure className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[1.5rem] border border-blue/15 bg-gradient-to-br from-blue-soft/60 via-transparent to-teal-soft/60"
              />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-navy-dark shadow-[var(--shadow-card-hover)]">
                <div className="relative aspect-[4/5] w-full sm:aspect-[16/11] lg:aspect-[4/5]">
                  <Image
                    src={HERO_IMAGE_SRC}
                    alt="Pharmaceutical researcher working with precision pipettes and laboratory glassware"
                    fill
                    priority
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 42vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-navy-dark/10 to-transparent"
                  />
                </div>

                <figcaption className="absolute right-0 bottom-0 left-0 p-4 sm:p-5">
                  <div className="rounded-xl border border-white/15 bg-navy/80 px-4 py-3 backdrop-blur-md">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-teal uppercase">
                      Research Focus
                    </p>
                    <p className="mt-1 text-sm font-medium leading-5 text-white">
                      Formulation Development &amp; Drug Discovery mentorship
                      for {siteConfig.audience}.
                    </p>
                  </div>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </Container>
    </Section>
  );
}
