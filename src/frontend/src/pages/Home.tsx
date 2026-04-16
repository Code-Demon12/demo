import { ProjectCard } from "@/components/ProjectCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SAMPLE_PROJECTS } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  Building2,
  CheckCircle2,
  CreditCard,
  Download,
  GraduationCap,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Users,
  Video,
  Zap,
} from "lucide-react";

// ─── Trust stats ──────────────────────────────────────────────────────────────
const STATS = [
  { value: "500+", label: "Projects Delivered", icon: Zap },
  { value: "2,000+", label: "Students Empowered", icon: Users },
  { value: "98%", label: "Satisfaction Rate", icon: BadgeCheck },
];

// ─── Categories ───────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id: "ecommerce",
    label: "E-Commerce",
    count: 42,
    icon: ShoppingCart,
    bg: "from-blue-50 to-cyan-50",
    iconColor: "text-blue-600",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "aiml",
    label: "AI / ML",
    count: 31,
    icon: BrainCircuit,
    bg: "from-purple-50 to-indigo-50",
    iconColor: "text-purple-600",
    badgeColor: "bg-purple-100 text-purple-700",
  },
  {
    id: "college",
    label: "College Projects",
    count: 78,
    icon: GraduationCap,
    bg: "from-amber-50 to-orange-50",
    iconColor: "text-amber-600",
    badgeColor: "bg-amber-100 text-amber-700",
  },
  {
    id: "business",
    label: "Business Systems",
    count: 55,
    icon: Building2,
    bg: "from-emerald-50 to-teal-50",
    iconColor: "text-emerald-600",
    badgeColor: "bg-emerald-100 text-emerald-700",
  },
];

// ─── How it works steps ───────────────────────────────────────────────────────
const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Browse & Choose",
    desc: "Explore 500+ ready-made projects across categories. Filter by tech stack, budget, or domain to find the perfect match.",
    icon: BookOpen,
    color: "text-primary",
    bg: "bg-primary/8",
  },
  {
    step: "02",
    title: "Purchase & Download",
    desc: "Secure checkout with Razorpay, PayPal, or Bank Transfer. Instantly get source code and full documentation.",
    icon: Download,
    color: "text-accent",
    bg: "bg-accent/8",
  },
  {
    step: "03",
    title: "Book a Live Session",
    desc: "Optional 1-on-1 expert sessions to walk through the code, answer questions, and help you customize it.",
    icon: Video,
    color: "text-primary",
    bg: "bg-primary/8",
  },
];

export default function Home() {
  const featured = SAMPLE_PROJECTS.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* ── Hero ── */}
      <section
        className="relative gradient-hero overflow-hidden py-24 md:py-32 lg:py-40"
        data-ocid="hero.section"
      >
        {/* decorative blobs */}
        <div
          className="pointer-events-none absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: "oklch(0.98 0.03 140 / 0.3)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: "oklch(0.98 0.03 230 / 0.3)" }}
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* pill label */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Ready-made projects for developers, students & businesses
          </div>

          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.08] tracking-tight">
            Build Your Project <span className="block">Without Headache</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Browse ready-made software projects with full source code,
            documentation, and optional live expert sessions. Launch faster.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/projects" data-ocid="hero.browse_projects_button">
              <Button
                size="lg"
                className="bg-white text-primary font-bold hover:bg-white/90 shadow-lg hover:shadow-xl transition-smooth h-12 px-8 text-base rounded-lg"
              >
                Browse Projects
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <a href="#how-it-works" data-ocid="hero.how_it_works_button">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base font-semibold border-white/40 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-smooth rounded-lg"
              >
                Get Custom Project
              </Button>
            </a>
          </div>

          {/* Trust chips */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              { icon: Zap, text: "500+ Projects Delivered" },
              { icon: ShieldCheck, text: "Secure Payments" },
              { icon: Video, text: "Expert Sessions" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white/90 text-sm border border-white/20"
              >
                <Icon className="w-3.5 h-3.5" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Row ── */}
      <section
        className="bg-card border-b border-border py-10"
        data-ocid="stats.section"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {STATS.map(({ value, label, icon: Icon }, i) => (
              <Card
                key={label}
                className="text-center shadow-sm border border-border hover:shadow-md transition-smooth"
                data-ocid={`stats.item.${i + 1}`}
              >
                <CardContent className="pt-6 pb-6">
                  <div className="flex justify-center mb-3">
                    <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <p className="font-display font-black text-3xl text-primary">
                    {value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground font-medium">
                    {label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="bg-background py-20" data-ocid="categories.section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="mb-3 font-medium px-3 py-1 text-primary border-primary/30 bg-primary/5"
            >
              Categories
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Browse by Category
            </h2>
            <p className="mt-3 text-muted-foreground text-base max-w-xl mx-auto">
              From college assignments to enterprise systems — find exactly what
              you need.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat.id}
                to="/projects"
                data-ocid={`categories.item.${i + 1}`}
              >
                <Card className="group h-full cursor-pointer border border-border hover:border-primary/30 hover:shadow-md transition-smooth hover:-translate-y-0.5">
                  <CardContent className="flex flex-col items-center text-center p-6 gap-4">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.bg} flex items-center justify-center group-hover:scale-110 transition-smooth`}
                    >
                      <cat.icon className={`w-7 h-7 ${cat.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-foreground">
                        {cat.label}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {cat.count} projects
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cat.badgeColor}`}
                    >
                      Explore →
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Projects ── */}
      <section
        className="bg-muted/30 py-20"
        data-ocid="featured_projects.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <Badge
                variant="outline"
                className="mb-3 font-medium px-3 py-1 text-accent border-accent/30 bg-accent/5"
              >
                Featured
              </Badge>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
                Featured Projects
              </h2>
              <p className="mt-2 text-muted-foreground text-base">
                Handpicked top-quality projects loved by our community.
              </p>
            </div>
            <Link to="/projects" data-ocid="featured_projects.view_all_link">
              <Button
                variant="outline"
                className="gap-2 border-border hover:border-primary hover:text-primary transition-smooth font-semibold shrink-0"
              >
                View All Projects
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="featured"
                index={i + 1}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/projects"
              data-ocid="featured_projects.browse_more_button"
            >
              <Button
                size="lg"
                className="btn-accent h-12 px-10 text-base font-bold shadow-md hover:shadow-lg transition-smooth"
              >
                Browse All Projects
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section
        id="how-it-works"
        className="bg-background py-20"
        data-ocid="how_it_works.section"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge
              variant="outline"
              className="mb-3 font-medium px-3 py-1 text-primary border-primary/30 bg-primary/5"
            >
              Simple Process
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              How It Works
            </h2>
            <p className="mt-3 text-muted-foreground text-base max-w-xl mx-auto">
              From browsing to launching — it only takes three steps.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {/* Connector line (desktop) */}
            <div className="hidden md:block absolute top-10 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px border-t-2 border-dashed border-border" />

            {HOW_IT_WORKS.map((step, i) => (
              <div
                key={step.step}
                className="flex flex-col items-center text-center gap-4"
                data-ocid={`how_it_works.step.${i + 1}`}
              >
                <div className="relative z-10">
                  <div
                    className={`w-20 h-20 rounded-2xl ${step.bg} flex items-center justify-center shadow-sm border border-border`}
                  >
                    <step.icon className={`w-9 h-9 ${step.color}`} />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-card border-2 border-primary flex items-center justify-center font-display font-black text-xs text-primary shadow-sm">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Included checklist */}
          <Card className="mt-16 border border-border bg-card shadow-sm">
            <CardContent className="py-8 px-8">
              <p className="font-display font-bold text-center text-foreground mb-6">
                Every project includes
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: Download, text: "Full Source Code" },
                  { icon: BookOpen, text: "Complete Documentation" },
                  { icon: Video, text: "Optional Live Session" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">
                        {text}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section
        className="relative gradient-hero overflow-hidden py-20 md:py-28"
        data-ocid="final_cta.section"
      >
        <div
          className="pointer-events-none absolute -top-16 -left-16 w-80 h-80 rounded-full opacity-10"
          style={{ background: "oklch(0.98 0.03 140 / 0.4)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-12 -right-12 w-64 h-64 rounded-full opacity-10"
          style={{ background: "oklch(0.98 0.03 240 / 0.4)" }}
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            500+ projects waiting for you
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white leading-tight">
            Ready to Build Something Amazing?
          </h2>
          <p className="mt-5 text-white/80 text-lg max-w-xl mx-auto leading-relaxed">
            Stop spending months building from scratch. Pick a proven project,
            customize it to your needs, and ship with confidence.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/projects" data-ocid="final_cta.browse_button">
              <Button
                size="lg"
                className="bg-white text-primary font-bold hover:bg-white/90 shadow-lg hover:shadow-xl transition-smooth h-12 px-8 text-base rounded-lg"
              >
                Browse All Projects
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <CreditCard className="w-4 h-4" />
              <span>Secure payment · Instant download</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
