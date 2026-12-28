import { FlaskConical, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-navy-light bg-navy text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-light text-teal ring-1 ring-white/10"
              >
                <FlaskConical className="h-5 w-5" strokeWidth={2} />
              </span>
              <span className="font-heading text-lg font-bold tracking-tight text-white">
                Pharma<span className="text-teal">Mentor</span>
              </span>
            </a>

            <p className="mt-4 max-w-md text-sm leading-6 text-white/75">
              {siteConfig.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {siteConfig.specialisations.map((spec) => (
                <span
                  key={spec.id}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/90"
                >
                  {spec.shortTitle}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {siteConfig.footerLinks.map((group) => (
              <div key={group.group}>
                <h3 className="font-heading text-xs font-semibold tracking-[0.1em] text-teal uppercase">
                  {group.group}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-sm text-white/75 transition-colors hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-white/10 bg-navy-dark/50 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-teal"
              aria-hidden="true"
            />
            <p className="text-xs leading-5 text-white/75 sm:text-sm sm:leading-6">
              <strong className="font-semibold text-white">
                Academic Integrity Notice:{" "}
              </strong>
              {siteConfig.academicIntegrityNote}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Focused on {siteConfig.audience}</p>
        </div>
      </Container>
    </footer>
  );
}
