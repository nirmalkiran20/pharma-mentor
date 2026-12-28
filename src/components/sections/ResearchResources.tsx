import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  FileText,
  FlaskConical,
  Info,
  Microscope,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { researchResources, type ResourceIconKey } from "@/data/resources";
import {
  Badge,
  Card,
  Container,
  Section,
  SectionHeading,
} from "@/components/ui";
import { cn } from "@/lib/cn";

const resourceIcons: Record<ResourceIconKey, LucideIcon> = {
  "book-open": BookOpen,
  "clipboard-list": ClipboardList,
  "flask-conical": FlaskConical,
  microscope: Microscope,
  "file-text": FileText,
  "shield-check": ShieldCheck,
};

export function ResearchResources() {
  return (
    <Section
      id="resources"
      tone="default"
      aria-labelledby="resources-heading"
    >
      <Container>
        <SectionHeading
          id="resources-heading"
          eyebrow="Research Knowledge Centre"
          title="Pharmaceutical Research Resources"
          description="Explore fundamental pharmaceutical research concepts, scientific literature and academic resources to strengthen your understanding of research and project development."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {researchResources.map((resource) => {
            const Icon = resourceIcons[resource.icon];
            const isTeal = resource.accent === "teal";

            return (
              <Card
                key={resource.id}
                padding="md"
                interactive
                className="group flex flex-col border-line/90"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
                      isTeal
                        ? "bg-teal-soft text-teal-dark group-hover:bg-teal group-hover:text-navy-dark"
                        : "bg-blue-soft text-blue group-hover:bg-blue group-hover:text-white"
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>

                  <Badge variant={isTeal ? "teal" : "blue"}>
                    {resource.category}
                  </Badge>
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold leading-snug text-navy">
                  {resource.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-ink-secondary">
                  {resource.description}
                </p>

                <div className="mt-6 border-t border-line pt-4 lg:mt-auto">
                  <a
                    href={resource.ctaHref}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue transition-colors hover:text-navy"
                  >
                    <span>{resource.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </Card>
            );
          })}
        </div>

        <p className="mt-8 flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-xs leading-5 text-ink-muted sm:items-center sm:text-sm">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-blue sm:mt-0"
            aria-hidden="true"
          />
          <span>
            These cards serve as concise educational previews to guide study and
            consultation discussions. Downloadable reference sheets will be added
            when finalised.
          </span>
        </p>
      </Container>
    </Section>
  );
}
