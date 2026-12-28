"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, FlaskConical, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ButtonLink, Container } from "@/components/ui";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-all duration-300",
        scrolled
          ? "border-line/90 bg-surface/92 shadow-[var(--shadow-nav)] backdrop-blur-md"
          : "border-line/40 bg-canvas/85 backdrop-blur-sm"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-3 sm:h-[4.75rem] xl:gap-6">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          aria-label={`${siteConfig.name} home`}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-teal shadow-sm ring-1 ring-navy/10 transition-colors duration-200 group-hover:bg-navy-light"
          >
            <FlaskConical className="h-[18px] w-[18px]" strokeWidth={2.1} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[1.125rem] font-bold tracking-[-0.03em] text-navy">
              Pharma<span className="text-blue">Mentor</span>
            </span>
            <span className="mt-1 hidden font-mono text-[9px] font-medium tracking-[0.14em] text-ink-muted uppercase sm:block">
              Research Guidance
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative rounded-lg px-2.5 py-2 text-[13px] font-medium text-ink-secondary transition-colors hover:bg-blue-soft/55 hover:text-navy xl:px-3 xl:text-sm"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute right-2.5 bottom-1 left-2.5 h-[1.5px] origin-left scale-x-0 rounded-full bg-teal transition-transform duration-200 group-hover:scale-x-100 xl:right-3 xl:left-3"
              />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2.5">
          <ButtonLink
            href="#booking"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Book Research Consultation
            <ArrowUpRight className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
          </ButtonLink>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-navy transition-colors hover:border-blue/40 hover:bg-blue-soft/50 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-line bg-surface/98 px-4 pt-2.5 pb-5 shadow-lg backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col gap-0.5">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-blue-soft/60 hover:text-navy"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3.5 border-t border-line pt-3.5">
            <ButtonLink
              href="#booking"
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => setMobileOpen(false)}
            >
              Book Research Consultation
              <ArrowUpRight className="h-4 w-4 text-teal" aria-hidden="true" />
            </ButtonLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
