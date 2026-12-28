import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "navy" | "blue" | "teal" | "neutral";

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  navy: "bg-navy/8 text-navy ring-1 ring-inset ring-navy/15",
  blue: "bg-blue-soft text-blue-dark ring-1 ring-inset ring-blue/20",
  teal: "bg-teal-soft text-teal-dark ring-1 ring-inset ring-teal/25",
  neutral: "bg-muted-surface text-ink-secondary ring-1 ring-inset ring-line",
};

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
