"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/data/faq";
import { cn } from "@/lib/cn";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow-card)]">
      {faqItems.map((item, index) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id} className="transition-colors hover:bg-canvas/55">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-teal sm:px-6 sm:py-5 cursor-pointer"
              >
                <span className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-xs font-semibold text-blue"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-base font-semibold leading-snug text-navy sm:text-[17px]">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200",
                    isOpen && "rotate-180 text-teal-dark"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5 sm:px-6 sm:pb-6"
            >
              <p className="pl-7 text-sm leading-6 text-ink-secondary sm:pl-8 sm:text-[15px] sm:leading-7">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
