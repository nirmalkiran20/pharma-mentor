import {
  ArrowRight,
  CalendarDays,
  ExternalLink,
  Mail,
  MessageCircle,
} from "lucide-react";
import {
  buildEmailUrl,
  buildWhatsAppUrl,
  isEmailConfigured,
  isWhatsAppConfigured,
  MENTOR_EMAIL,
} from "@/data/contact";
import { ButtonLink, Container, Section } from "@/components/ui";

export function ContactSection() {
  const showWhatsApp = isWhatsAppConfigured();
  const showEmail = isEmailConfigured();
  const whatsAppHref = showWhatsApp
    ? buildWhatsAppUrl(
        "Hello PharmaMentor, I have an enquiry regarding pharmaceutical research mentorship."
      )
    : null;
  const emailHref = showEmail
    ? buildEmailUrl("PharmaMentor Research Consultation Enquiry")
    : null;

  return (
    <Section
      id="contact"
      tone="tinted"
      bottomDivider={false}
      aria-labelledby="contact-heading"
    >
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-white shadow-[var(--shadow-card-hover)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          {/* Subtle scientific glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_90%_15%,rgba(32,163,158,0.22),transparent_65%),radial-gradient(ellipse_45%_55%_at_10%_90%,rgba(40,120,181,0.24),transparent_65%)]"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-teal uppercase">
                <span aria-hidden="true" className="h-px w-6 bg-teal" />
                Connect With PharmaMentor
              </p>

              <h2
                id="contact-heading"
                className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Start Your Pharmaceutical Research Journey
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Have questions about your final-year research project, proposed
                research title or pharmaceutical research methodology? Connect
                with us to request an academic research consultation.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ButtonLink href="#booking" variant="accent" size="lg">
                  Book Research Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                {showWhatsApp && whatsAppHref ? (
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <MessageCircle className="h-4 w-4 text-teal" aria-hidden="true" />
                    WhatsApp Enquiry
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                {showEmail && emailHref ? (
                  <a
                    href={emailHref}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <Mail className="h-4 w-4 text-teal" aria-hidden="true" />
                    {MENTOR_EMAIL}
                  </a>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-navy-dark/55 p-6 backdrop-blur-sm">
                <div className="flex items-center gap-2.5 text-teal">
                  <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-heading text-base font-semibold text-white">
                    Weekend Availability
                  </h3>
                </div>
                <p className="mt-3 text-sm font-medium text-white/95">
                  Saturday &amp; Sunday Sessions
                </p>
                <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm sm:leading-6">
                  Consultation requests are accepted for weekend sessions. Exact
                  dates, timing, and consultation mode require confirmation from
                  the mentor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
