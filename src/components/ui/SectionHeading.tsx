import { cn } from "@/lib/cn";

export interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        isCentered ? "mx-auto max-w-2xl items-center text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] uppercase",
            isDark ? "text-teal" : "text-blue"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-px w-6",
              isDark ? "bg-teal" : "bg-teal"
            )}
          />
          {eyebrow}
        </span>
      ) : null}

      <h2
        id={id}
        className={cn(
          "font-heading text-3xl font-bold tracking-tight sm:text-4xl",
          isDark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "text-base leading-7 sm:text-lg",
            isDark ? "text-white/80" : "text-ink-secondary"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
