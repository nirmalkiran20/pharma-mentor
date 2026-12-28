"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  FlaskConical,
  GraduationCap,
  Microscope,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  TOPIC_SELECTION_EVENT,
  TOPIC_STORAGE_KEY,
  researchTopics,
  topicCategoryOptions,
  type ResearchTopic,
  type TopicCategoryFilter,
} from "@/data/research-topics";
import { Badge, Button, ButtonLink, Card } from "@/components/ui";
import { cn } from "@/lib/cn";

export function ResearchTopicsExplorer() {
  const [selectedCategory, setSelectedCategory] =
    useState<TopicCategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTopics = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return researchTopics.filter((topic) => {
      const matchesCategory =
        selectedCategory === "all" || topic.domainId === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        topic.title.toLowerCase().includes(query) ||
        topic.domainLabel.toLowerCase().includes(query) ||
        topic.studyType.toLowerCase().includes(query) ||
        topic.description.toLowerCase().includes(query) ||
        topic.academicLevel.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleSelectTopic = (topic: ResearchTopic) => {
    try {
      window.sessionStorage.setItem(
        TOPIC_STORAGE_KEY,
        JSON.stringify({
          id: topic.id,
          title: topic.title,
          domainLabel: topic.domainLabel,
        })
      );
    } catch {
      // Storage may be unavailable in restricted browsing contexts.
    }

    window.dispatchEvent(
      new CustomEvent(TOPIC_SELECTION_EVENT, {
        detail: {
          id: topic.id,
          title: topic.title,
          domainLabel: topic.domainLabel,
        },
      })
    );
  };

  const handleReset = () => {
    setSelectedCategory("all");
    setSearchQuery("");
  };

  const hasActiveFilters = selectedCategory !== "all" || searchQuery.trim().length > 0;

  return (
    <div className="mt-10 space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow-card)] sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter research topics by domain"
          className="flex flex-wrap gap-2"
        >
          {topicCategoryOptions.map((option) => {
            const isActive = selectedCategory === option.id;

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(option.id)}
                className={cn(
                  "inline-flex items-center rounded-lg px-3.5 py-2 text-left text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:text-sm cursor-pointer",
                  isActive
                    ? "bg-navy text-white shadow-sm"
                    : "border border-line bg-canvas text-ink-secondary hover:border-blue/40 hover:bg-blue-soft/50 hover:text-navy"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-sm">
          <label htmlFor="topic-search" className="sr-only">
            Search proposed research titles
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="topic-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search research titles or study types..."
            className="h-10 w-full rounded-lg border border-line bg-canvas pr-9 pl-10 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-blue focus:bg-surface focus:outline-none focus:ring-2 focus:ring-teal/30"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-muted-surface hover:text-navy"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Results Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-muted">
        <p aria-live="polite">
          Showing{" "}
          <span className="font-semibold text-navy">
            {filteredTopics.length}
          </span>{" "}
          of {researchTopics.length} illustrative proposed{" "}
          {filteredTopics.length === 1 ? "topic" : "topics"}
        </p>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-blue transition-colors hover:bg-blue-soft/60 hover:text-navy cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset filters
          </button>
        ) : null}
      </div>

      {/* Topic Cards Grid */}
      {filteredTopics.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => {
            const isFormulation =
              topic.domainId === "formulation-development";

            return (
              <Card
                key={topic.id}
                padding="md"
                interactive
                className="group flex flex-col border-line/90"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={isFormulation ? "blue" : "teal"}>
                    {isFormulation ? (
                      <FlaskConical className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Microscope className="h-3 w-3" aria-hidden="true" />
                    )}
                    {isFormulation ? "Formulation Development" : "Drug Discovery"}
                  </Badge>
                  <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-ink-muted uppercase">
                    Illustrative
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-navy">
                  {topic.title}
                </h3>

                <p className="mt-2 font-mono text-[11px] font-medium text-blue-dark">
                  {topic.studyType}
                </p>

                <p className="mt-3 text-sm leading-6 text-ink-secondary">
                  {topic.description}
                </p>

                <div className="mt-6 flex flex-col gap-4 border-t border-line pt-4 lg:mt-auto">
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <GraduationCap
                      className="h-4 w-4 shrink-0 text-teal-dark"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-ink-secondary">
                        Suitable Level:
                      </strong>{" "}
                      {topic.academicLevel}
                    </span>
                  </div>

                  <ButtonLink
                    href="#booking"
                    variant="outline"
                    size="sm"
                    className="w-full justify-between group-hover:border-navy group-hover:bg-navy group-hover:text-white"
                    onClick={() => handleSelectTopic(topic)}
                  >
                    <span>Enquire About This Topic</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </ButtonLink>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
          <p className="font-heading text-lg font-semibold text-navy">
            No matching research topics found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
            Try adjusting your search keywords or switching back to all
            pharmaceutical research domains.
          </p>
          <div className="mt-5">
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Show All Topics
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
