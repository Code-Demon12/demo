import { ProjectCard } from "@/components/ProjectCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { SAMPLE_PROJECTS } from "@/types";
import type { ProjectCategory, ProjectFilters } from "@/types";
import { LayoutGrid, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";

// ─── Constants ───────────────────────────────────────────────────────────────
const CATEGORIES: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "All Categories", value: "all" },
  { label: "E-Commerce", value: "ecommerce" },
  { label: "AI / ML", value: "aiml" },
  { label: "College Projects", value: "college" },
  { label: "Business Systems", value: "business" },
  { label: "Other", value: "other" },
];

const PRICE_RANGES: { label: string; min?: number; max?: number }[] = [
  { label: "All Prices" },
  { label: "Under ₹500", max: 50000 },
  { label: "₹500 – ₹2,000", min: 50000, max: 200000 },
  { label: "₹2,000+", min: 200000 },
];

const TECH_OPTIONS = [
  "React",
  "Python",
  "Node.js",
  "FastAPI",
  "Flutter",
  "Django",
  "TypeScript",
  "Vue.js",
  "MongoDB",
  "GraphQL",
];

// ─── FilterSection component ─────────────────────────────────────────────────
function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h3>
      {children}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Projects() {
  const [filters, setFilters] = useState<ProjectFilters>({
    category: "all",
    techStack: [],
    searchQuery: "",
  });
  const [selectedPriceIndex, setSelectedPriceIndex] = useState(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedPrice = PRICE_RANGES[selectedPriceIndex];

  // ─── Filtering logic ──────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return SAMPLE_PROJECTS.filter((p) => {
      if (
        filters.category &&
        filters.category !== "all" &&
        p.category !== filters.category
      )
        return false;
      if (selectedPrice.min !== undefined && p.price < selectedPrice.min)
        return false;
      if (selectedPrice.max !== undefined && p.price > selectedPrice.max)
        return false;
      if (filters.techStack && filters.techStack.length > 0) {
        const hasAll = filters.techStack.every((t) =>
          p.techStack.some((pt) => pt.toLowerCase() === t.toLowerCase()),
        );
        if (!hasAll) return false;
      }
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        if (
          !p.title.toLowerCase().includes(q) &&
          !p.description.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [filters, selectedPrice]);

  // ─── Helpers ─────────────────────────────────────────────────────────────
  function toggleTech(tech: string) {
    setFilters((prev) => {
      const current = prev.techStack ?? [];
      const exists = current.includes(tech);
      return {
        ...prev,
        techStack: exists
          ? current.filter((t) => t !== tech)
          : [...current, tech],
      };
    });
  }

  function clearFilters() {
    setFilters({ category: "all", techStack: [], searchQuery: "" });
    setSelectedPriceIndex(0);
  }

  const hasActiveFilters =
    filters.category !== "all" ||
    selectedPriceIndex !== 0 ||
    (filters.techStack?.length ?? 0) > 0;

  const activeFilterCount =
    (filters.category !== "all" ? 1 : 0) +
    (selectedPriceIndex !== 0 ? 1 : 0) +
    (filters.techStack?.length ?? 0);

  // ─── Filter panel (shared between sidebar and mobile) ─────────────────────
  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Category */}
      <FilterSection title="Category">
        <div className="space-y-1.5">
          {CATEGORIES.map(({ label, value }) => (
            <button
              key={value}
              data-ocid={`projects.category_filter.${value}`}
              onClick={() => setFilters((p) => ({ ...p, category: value }))}
              type="button"
              className={cn(
                "w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-smooth",
                filters.category === value
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-foreground hover:bg-muted",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </FilterSection>

      <Separator />

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="space-y-1.5">
          {PRICE_RANGES.map(({ label }, idx) => (
            <button
              type="button"
              key={label}
              data-ocid={`projects.price_filter.${idx}`}
              onClick={() => setSelectedPriceIndex(idx)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-smooth",
                selectedPriceIndex === idx
                  ? "bg-accent text-accent-foreground shadow-sm"
                  : "text-foreground hover:bg-muted",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </FilterSection>

      <Separator />

      {/* Tech Stack */}
      <FilterSection title="Tech Stack">
        <div className="flex flex-wrap gap-2">
          {TECH_OPTIONS.map((tech) => {
            const active = filters.techStack?.includes(tech) ?? false;
            return (
              <button
                type="button"
                key={tech}
                data-ocid={`projects.tech_filter.${tech.toLowerCase()}`}
                onClick={() => toggleTech(tech)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold border transition-smooth",
                  active
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-background text-foreground border-border hover:border-primary/50 hover:text-primary",
                )}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Clear button */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilters}
          data-ocid="projects.clear_filters_button"
          className="w-full gap-2 text-destructive border-destructive/30 hover:bg-destructive/5"
        >
          <X className="w-3.5 h-3.5" />
          Clear Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* ── Page Header ─────────────────────────────────────────────────────── */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <LayoutGrid className="w-5 h-5 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Marketplace
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground tracking-tight">
                Browse Projects
              </h1>
              <p className="mt-2 text-muted-foreground text-sm max-w-lg">
                Production-ready software projects. Download source code, docs,
                and optionally book a live expert session.
              </p>
            </div>

            {/* Active filter badges */}
            {hasActiveFilters && (
              <div
                className="flex flex-wrap gap-1.5"
                data-ocid="projects.active_filters"
              >
                {filters.category !== "all" && (
                  <Badge variant="secondary" className="text-xs gap-1">
                    {
                      CATEGORIES.find((c) => c.value === filters.category)
                        ?.label
                    }
                    <button
                      type="button"
                      onClick={() =>
                        setFilters((p) => ({ ...p, category: "all" }))
                      }
                      className="ml-0.5 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {selectedPriceIndex !== 0 && (
                  <Badge variant="secondary" className="text-xs gap-1">
                    {PRICE_RANGES[selectedPriceIndex].label}
                    <button
                      type="button"
                      onClick={() => setSelectedPriceIndex(0)}
                      className="ml-0.5 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {filters.techStack?.map((t) => (
                  <Badge key={t} variant="secondary" className="text-xs gap-1">
                    {t}
                    <button
                      type="button"
                      onClick={() => toggleTech(t)}
                      className="ml-0.5 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* ── Desktop Sidebar ─────────────────────────────────────────────── */}
          <aside className="hidden lg:block w-56 xl:w-64 flex-shrink-0">
            <div className="sticky top-6 bg-card border border-border rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <span className="font-display font-semibold text-foreground text-sm">
                  Filters
                </span>
                {hasActiveFilters && (
                  <Badge className="h-5 px-1.5 text-[10px] bg-primary text-primary-foreground">
                    {activeFilterCount}
                  </Badge>
                )}
              </div>
              <FilterPanel />
            </div>
          </aside>

          {/* ── Main content ─────────────────────────────────────────────────── */}
          <div className="flex-1 min-w-0">
            {/* Search + mobile filter trigger */}
            <div className="flex gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <Input
                  placeholder="Search projects..."
                  value={filters.searchQuery ?? ""}
                  onChange={(e) =>
                    setFilters((p) => ({ ...p, searchQuery: e.target.value }))
                  }
                  className="pl-9 bg-card border-border focus-visible:ring-primary"
                  data-ocid="projects.search_input"
                />
              </div>
              {/* Mobile filter toggle */}
              <Button
                variant="outline"
                className="lg:hidden gap-2 flex-shrink-0"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                data-ocid="projects.mobile_filter_toggle"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {hasActiveFilters && (
                  <Badge className="ml-1 h-4 px-1 text-[10px] bg-primary text-primary-foreground">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </div>

            {/* Mobile filter panel */}
            {mobileFiltersOpen && (
              <div className="lg:hidden mb-6 bg-card border border-border rounded-xl p-5 shadow-sm">
                <FilterPanel />
              </div>
            )}

            {/* Results count */}
            <div className="flex items-center justify-between mb-5">
              <p
                className="text-sm text-muted-foreground"
                data-ocid="projects.results_count"
              >
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                {filtered.length === 1 ? "project" : "projects"}
                {filters.searchQuery && (
                  <span>
                    {" "}
                    for{" "}
                    <span className="font-medium text-foreground">
                      "{filters.searchQuery}"
                    </span>
                  </span>
                )}
              </p>
            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                data-ocid="projects.grid"
              >
                {filtered.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    variant="featured"
                    index={i + 1}
                  />
                ))}
              </div>
            ) : (
              /* Empty state */
              <div
                className="flex flex-col items-center justify-center py-24 text-center"
                data-ocid="projects.empty_state"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-5 shadow-inner">
                  <Search className="w-7 h-7 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  No projects found
                </h3>
                <p className="text-muted-foreground text-sm max-w-xs mb-6">
                  Try adjusting your filters or search term to find what you're
                  looking for.
                </p>
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  data-ocid="projects.empty_state_clear_button"
                  className="gap-2"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
