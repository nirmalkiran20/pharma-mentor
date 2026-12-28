import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type SectionTone = "default" | "surface" | "tinted" | "navy";
type SectionSpacing = "compact" | "default" | "spacious";

export interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  tone?: SectionTone;
  spacing?: SectionSpacing;
  bottomDivider?: boolean;
}

const toneClasses: Record<SectionTone, string> = {
  default: "bg-canvas text-ink",
  surface: "bg-surface text-ink",
  tinted: "bg-blue-soft/45 text-ink",
  navy: "bg-navy text-white",
};

const spacingClasses: Record<SectionSpacing, string> = {
  compact: "py-14 sm:py-16",
  default: "py-20 sm:py-24",
  spacious: "py-24 sm:py-32",
};

export function Section({
  tone = "default",
  spacing = "default",
  bottomDivider = true,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative w-full scroll-mt-20",
        toneClasses[tone],
        spacingClasses[spacing],
        bottomDivider && "border-b border-solid border-divider",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
