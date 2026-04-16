import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  cn,
  formatPrice,
  getCategoryColor,
  getCategoryLabel,
  getTechBadgeColor,
} from "@/lib/utils";
import { SAMPLE_PROJECTS } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Download,
  FileText,
  Headphones,
  Heart,
  Play,
  ShieldCheck,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

// ─── Breadcrumb ───────────────────────────────────────────────────────────────
function Breadcrumb({ title }: { title: string }) {
  return (
    <nav
      aria-label="breadcrumb"
      className="flex items-center gap-1.5 text-sm text-muted-foreground mb-8"
    >
      <Link
        to="/"
        className="hover:text-foreground transition-colors"
        data-ocid="breadcrumb.home_link"
      >
        Home
      </Link>
      <ChevronRight className="h-3.5 w-3.5 shrink-0" />
      <Link
        to="/projects"
        className="hover:text-foreground transition-colors"
        data-ocid="breadcrumb.projects_link"
      >
        Projects
      </Link>
      <ChevronRight className="h-3.5 w-3.5 shrink-0" />
      <span className="text-foreground font-medium truncate max-w-[200px]">
        {title}
      </span>
    </nav>
  );
}

// ─── Rating Stars ─────────────────────────────────────────────────────────────
function RatingStars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const frac = rating - full;
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Rating: ${rating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
            i <= full
              ? "fill-amber-400 text-amber-400"
              : i === full + 1 && frac >= 0.5
                ? "fill-amber-200 text-amber-400"
                : "text-muted-foreground/30 fill-none",
          )}
        />
      ))}
      <span className="ml-1 text-sm font-semibold text-foreground">
        {rating}
      </span>
    </div>
  );
}

// ─── Included Item ────────────────────────────────────────────────────────────
function IncludedItem({
  icon: Icon,
  label,
  sub,
}: {
  icon: React.ElementType;
  label: string;
  sub: string;
}) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="flex-shrink-0 h-9 w-9 rounded-lg bg-accent/10 flex items-center justify-center">
        <Icon className="h-4 w-4 text-accent" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
      </div>
      <CheckCircle2 className="ml-auto h-5 w-5 text-accent shrink-0 mt-0.5" />
    </div>
  );
}

// ─── 404 State ────────────────────────────────────────────────────────────────
function NotFound() {
  return (
    <div
      className="flex flex-col items-center justify-center py-32 text-center"
      data-ocid="project_details.not_found"
    >
      <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mb-6">
        <BookOpen className="h-10 w-10 text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-bold font-display text-foreground mb-2">
        Project Not Found
      </h2>
      <p className="text-muted-foreground max-w-sm mb-8">
        We couldn't find the project you're looking for. It may have been
        removed or the link is incorrect.
      </p>
      <Link to="/projects" data-ocid="project_details.browse_projects_link">
        <Button variant="default" size="lg">
          Browse All Projects
        </Button>
      </Link>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProjectDetails() {
  const { id } = useParams({ from: "/default-layout/projects/$id" });
  const project = SAMPLE_PROJECTS.find((p) => p.id === id);
  const [wishlist, setWishlist] = useState(false);

  if (!project) return <NotFound />;

  const {
    title,
    description,
    price,
    category,
    techStack,
    features,
    isPremium,
    rating,
    downloadCount,
  } = project;

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      data-ocid="project_details.page"
    >
      <Breadcrumb title={title} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* ── LEFT COLUMN ──────────────────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-10">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border",
                  getCategoryColor(category),
                )}
              >
                {getCategoryLabel(category)}
              </span>
              {isPremium && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border bg-amber-50 text-amber-700 border-amber-200">
                  <Zap className="h-3 w-3" />
                  Premium
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold font-display text-foreground leading-tight">
              {title}
            </h1>

            {/* Tech Stack */}
            <div
              className="flex flex-wrap gap-2"
              data-ocid="project_details.tech_badges"
            >
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border",
                    getTechBadgeColor(tech),
                  )}
                >
                  <Code2 className="h-3 w-3 opacity-70" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <Separator />

          {/* Description */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold font-display text-foreground">
              About This Project
            </h2>
            <p className="text-muted-foreground leading-relaxed text-base">
              {description}
            </p>
          </div>

          {/* Features */}
          <div
            className="rounded-xl border border-border bg-card p-6 space-y-4"
            data-ocid="project_details.features_section"
          >
            <h2 className="text-lg font-semibold font-display text-foreground flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Key Features
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What's Included */}
          <div
            className="rounded-xl border border-border bg-card p-6"
            data-ocid="project_details.whats_included_section"
          >
            <h2 className="text-lg font-semibold font-display text-foreground flex items-center gap-2 mb-1">
              <ShieldCheck className="h-5 w-5 text-primary" />
              What's Included
            </h2>
            <p className="text-sm text-muted-foreground mb-2">
              Everything you need to get started and launch faster.
            </p>
            <div className="divide-y divide-border">
              <IncludedItem
                icon={Code2}
                label="Full Source Code"
                sub="Clean, commented, production-ready codebase"
              />
              <IncludedItem
                icon={FileText}
                label="Technical Documentation"
                sub="Setup guide, architecture diagrams, and API docs"
              />
              <IncludedItem
                icon={Headphones}
                label="Live Expert Session (1 hour)"
                sub="1-on-1 walkthrough with the project creator"
              />
              <IncludedItem
                icon={Clock}
                label="6 Months Support"
                sub="Bug fixes and implementation questions answered promptly"
              />
            </div>
          </div>

          {/* Demo Video */}
          <div
            className="rounded-xl border border-border bg-card overflow-hidden"
            data-ocid="project_details.demo_section"
          >
            <div className="p-5 border-b border-border flex items-center gap-2">
              <Play className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold font-display text-foreground">
                Demo Preview
              </h2>
            </div>
            <div className="relative aspect-video bg-muted flex flex-col items-center justify-center gap-4 group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
              <div className="relative z-10 h-16 w-16 rounded-full bg-card shadow-lg flex items-center justify-center border border-border group-hover:scale-105 transition-smooth">
                <Play className="h-7 w-7 text-primary fill-primary/20 ml-0.5" />
              </div>
              <p className="relative z-10 text-sm text-muted-foreground font-medium">
                Click to watch the full walkthrough
              </p>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN (sticky sidebar) ────────────────────────────── */}
        <aside
          className="lg:sticky lg:top-8 space-y-4"
          data-ocid="project_details.sidebar"
        >
          <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
            {/* Price block */}
            <div className="p-6 space-y-1 border-b border-border bg-accent/5">
              <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                Starting at
              </p>
              <p
                className="text-4xl font-bold font-display text-accent"
                data-ocid="project_details.price"
              >
                {formatPrice(price)}
              </p>
              <p className="text-xs text-muted-foreground">
                One-time payment · Instant access
              </p>
            </div>

            {/* CTA actions */}
            <div className="p-6 space-y-3">
              <Link to="/checkout" data-ocid="project_details.buy_now_button">
                <Button
                  className="w-full h-12 text-base font-semibold bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm transition-smooth"
                  size="lg"
                >
                  Buy Now
                </Button>
              </Link>

              <Button
                variant="outline"
                className="w-full h-11 font-semibold transition-smooth"
                onClick={() => setWishlist((v) => !v)}
                data-ocid="project_details.wishlist_button"
                aria-pressed={wishlist}
              >
                <Heart
                  className={cn(
                    "h-4 w-4 mr-2 transition-smooth",
                    wishlist
                      ? "fill-rose-500 text-rose-500"
                      : "text-muted-foreground",
                  )}
                />
                {wishlist ? "Saved to Wishlist" : "Add to Wishlist"}
              </Button>
            </div>

            <Separator />

            {/* Stats */}
            <div className="px-6 py-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Rating</span>
                <RatingStars rating={rating} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Downloads</span>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <Download className="h-4 w-4 text-muted-foreground" />
                  {downloadCount.toLocaleString()}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Expert sessions
                </span>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  Available
                </div>
              </div>
            </div>

            <Separator />

            {/* Secure payment badge */}
            <div
              className="px-6 py-4 flex items-center gap-3"
              data-ocid="project_details.secure_payment_badge"
            >
              <ShieldCheck className="h-8 w-8 text-primary shrink-0" />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Secure Payment
                </p>
                <p className="text-xs text-muted-foreground">
                  Razorpay · PayPal · Bank Transfer
                </p>
              </div>
            </div>

            <Separator />

            {/* Free Consultation */}
            <div className="px-6 py-5">
              <div className="rounded-lg bg-primary/5 border border-primary/20 p-4 flex items-start gap-3">
                <CalendarClock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    Free Consultation
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 mb-2">
                    Unsure if this project fits your needs? Talk to our expert
                    first.
                  </p>
                  <a
                    href="mailto:hello@rachanatva.com?subject=Free+Consultation"
                    className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1"
                    data-ocid="project_details.consultation_link"
                  >
                    Book a Free Consultation
                    <ChevronRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social proof mini-card */}
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Trusted by developers
            </p>
            <div className="flex -space-x-2 mb-3">
              {["AB", "SK", "MR", "PD", "NV"].map((initials) => (
                <div
                  key={initials}
                  className="h-8 w-8 rounded-full bg-primary/10 border-2 border-card flex items-center justify-center"
                >
                  <span className="text-[10px] font-bold text-primary">
                    {initials}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground">
                500+ students & businesses
              </span>{" "}
              have already accelerated their development with Rachanatva
              projects.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
