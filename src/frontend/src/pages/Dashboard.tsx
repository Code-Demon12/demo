import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn, formatDate, formatPrice, getCategoryLabel } from "@/lib/utils";
import { SAMPLE_ORDERS, SAMPLE_PROJECTS, SAMPLE_SESSIONS } from "@/types";
import type { Order, Project, Session, SessionStatus } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  IndianRupee,
  Package,
  ShoppingBag,
  Video,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────
const USER_NAME = "Arjun Sharma";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getSessionForProject(
  projectId: string,
  sessions: Session[],
): Session | undefined {
  return sessions.find((s) => s.projectId === projectId);
}

function getProjectById(id: string, projects: Project[]): Project | undefined {
  return projects.find((p) => p.id === id);
}

// ─── SessionBadge ─────────────────────────────────────────────────────────────
interface SessionBadgeProps {
  status: SessionStatus | "none";
}

function SessionBadge({ status }: SessionBadgeProps) {
  const config: Record<
    SessionStatus | "none",
    { label: string; className: string }
  > = {
    none: {
      label: "No Session",
      className: "bg-muted text-muted-foreground border-border",
    },
    pending: {
      label: "Pending",
      className: "bg-amber-50 text-amber-700 border-amber-200",
    },
    scheduled: {
      label: "Scheduled",
      className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    completed: {
      label: "Completed",
      className: "bg-muted text-muted-foreground border-border",
    },
  };
  const { label, className } = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border",
        className,
      )}
    >
      {status === "scheduled" && <CheckCircle2 className="w-3 h-3" />}
      {status === "pending" && <Clock className="w-3 h-3" />}
      {status === "none" && <AlertCircle className="w-3 h-3" />}
      {label}
    </span>
  );
}

// ─── StatCard ─────────────────────────────────────────────────────────────────
interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: "blue" | "green" | "default";
}

function StatCard({ icon, label, value, accent = "default" }: StatCardProps) {
  const accentMap = {
    blue: "from-blue-50 to-indigo-50 border-blue-100",
    green: "from-emerald-50 to-teal-50 border-emerald-100",
    default: "from-secondary/50 to-muted/50 border-border",
  };
  const iconMap = {
    blue: "text-blue-600 bg-blue-100",
    green: "text-emerald-600 bg-emerald-100",
    default: "text-primary bg-primary/10",
  };
  return (
    <div
      className={cn(
        "rounded-xl border bg-gradient-to-br p-5 flex items-center gap-4",
        accentMap[accent],
      )}
    >
      <div className={cn("p-3 rounded-lg", iconMap[accent])}>{icon}</div>
      <div>
        <p className="text-sm text-muted-foreground font-medium">{label}</p>
        <p className="text-xl font-display font-bold text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}

// ─── ProjectCard ─────────────────────────────────────────────────────────────
interface PurchasedProjectCardProps {
  order: Order;
  project: Project;
  session: Session | undefined;
  index: number;
}

function PurchasedProjectCard({
  order,
  project,
  session,
  index,
}: PurchasedProjectCardProps) {
  const sessionStatus: SessionStatus | "none" = session?.status ?? "none";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      data-ocid={`my_projects.item.${index + 1}`}
    >
      <Card className="h-full border border-border bg-card hover:shadow-md transition-smooth overflow-hidden">
        <CardHeader className="pb-3 pt-5 px-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2">
                {project.title}
              </h3>
            </div>
            <Badge
              variant="outline"
              className="shrink-0 text-xs border capitalize font-medium bg-secondary text-secondary-foreground"
            >
              {getCategoryLabel(project.category)}
            </Badge>
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(order.createdAt)}
            </span>
            <span className="flex items-center gap-1 font-semibold text-foreground">
              <IndianRupee className="w-3 h-3" />
              {formatPrice(order.amount).replace("₹", "")}
            </span>
          </div>
        </CardHeader>

        <Separator />

        <CardContent className="px-5 py-4 space-y-3">
          {/* Session status */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">
              Expert Session
            </span>
            <SessionBadge status={sessionStatus} />
          </div>

          {/* Meeting link if scheduled */}
          {session?.meetingLink && session.status === "scheduled" && (
            <a
              href={session.meetingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-medium text-primary hover:underline transition-smooth"
              data-ocid={`my_projects.meeting_link.${index + 1}`}
            >
              <Video className="w-3.5 h-3.5" />
              Join Meeting
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          )}

          {/* Scheduled date */}
          {session?.scheduledAt && session.status === "scheduled" && (
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {formatDate(session.scheduledAt)}
            </p>
          )}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <Button
              size="sm"
              className="flex-1 gap-2 bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth"
              data-ocid={`my_projects.download_button.${index + 1}`}
            >
              <Download className="w-4 h-4" />
              Download Source
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex-1 gap-2 border-primary/30 text-primary hover:bg-primary/5 transition-smooth"
              data-ocid={`my_projects.book_session_button.${index + 1}`}
            >
              <Video className="w-4 h-4" />
              Book Session
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Sessions Table ───────────────────────────────────────────────────────────
interface SessionsTableProps {
  sessions: Session[];
  projects: Project[];
}

function SessionsTable({ sessions, projects }: SessionsTableProps) {
  if (sessions.length === 0) {
    return (
      <div
        className="text-center py-16 text-muted-foreground"
        data-ocid="my_sessions.empty_state"
      >
        <Calendar className="w-12 h-12 mx-auto mb-4 opacity-30" />
        <p className="font-medium">No sessions booked yet</p>
        <p className="text-sm mt-1">
          Book an expert session from your projects
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm" data-ocid="my_sessions.table">
        <thead>
          <tr className="bg-muted/60 border-b border-border">
            <th className="text-left px-5 py-3.5 font-semibold text-foreground text-xs uppercase tracking-wider">
              Project
            </th>
            <th className="text-left px-5 py-3.5 font-semibold text-foreground text-xs uppercase tracking-wider">
              Status
            </th>
            <th className="text-left px-5 py-3.5 font-semibold text-foreground text-xs uppercase tracking-wider hidden sm:table-cell">
              Scheduled Date
            </th>
            <th className="text-left px-5 py-3.5 font-semibold text-foreground text-xs uppercase tracking-wider hidden md:table-cell">
              Meeting Link
            </th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session, i) => {
            const project = getProjectById(session.projectId, projects);
            return (
              <tr
                key={session.id}
                className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                data-ocid={`my_sessions.item.${i + 1}`}
              >
                <td className="px-5 py-4">
                  <span className="font-medium text-foreground line-clamp-1">
                    {project?.title ?? "Unknown Project"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <SessionBadge status={session.status} />
                </td>
                <td className="px-5 py-4 hidden sm:table-cell text-muted-foreground">
                  {session.scheduledAt ? formatDate(session.scheduledAt) : "—"}
                </td>
                <td className="px-5 py-4 hidden md:table-cell">
                  {session.meetingLink ? (
                    <a
                      href={session.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-primary hover:underline font-medium"
                      data-ocid={`my_sessions.meeting_link.${i + 1}`}
                    >
                      <Video className="w-3.5 h-3.5" />
                      Join
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── Empty State ─────────────────────────────────────────────────────────────
function EmptyProjects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center py-20 flex flex-col items-center"
      data-ocid="my_projects.empty_state"
    >
      <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
        <ShoppingBag className="w-9 h-9 text-primary" />
      </div>
      <h3 className="text-xl font-display font-semibold text-foreground mb-2">
        No projects yet
      </h3>
      <p className="text-muted-foreground text-sm max-w-xs mb-6">
        Browse our catalog and purchase your first project to get started.
      </p>
      <Button asChild className="btn-primary gap-2">
        <Link to="/projects" data-ocid="my_projects.browse_link">
          <Package className="w-4 h-4" />
          Browse Projects
        </Link>
      </Button>
    </motion.div>
  );
}

// ─── Tab type ─────────────────────────────────────────────────────────────────
type Tab = "projects" | "sessions";

// ─── Dashboard Page ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");

  // Derive data
  const orders = SAMPLE_ORDERS;
  const sessions = SAMPLE_SESSIONS;
  const purchasedCount = orders.length;
  const activeSessionsCount = sessions.filter(
    (s) => s.status === "scheduled" || s.status === "pending",
  ).length;
  const totalSpent = orders.reduce((sum, o) => sum + o.amount, 0);

  const tabs: { id: Tab; label: string }[] = [
    { id: "projects", label: "My Projects" },
    { id: "sessions", label: "My Sessions" },
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* ── Header banner ─────────────────────────────────────────────── */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1
              className="text-2xl sm:text-3xl font-display font-bold text-foreground"
              data-ocid="dashboard.page"
            >
              My Dashboard
            </h1>
            <p className="text-muted-foreground mt-1 text-sm sm:text-base">
              Welcome back,{" "}
              <span className="font-semibold text-foreground">{USER_NAME}</span>
              ! Here's your purchase overview.
            </p>
          </motion.div>

          {/* Stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <StatCard
              icon={<Package className="w-5 h-5" />}
              label="Purchased Projects"
              value={String(purchasedCount)}
              accent="blue"
            />
            <StatCard
              icon={<Calendar className="w-5 h-5" />}
              label="Active Sessions"
              value={String(activeSessionsCount)}
              accent="green"
            />
            <StatCard
              icon={<IndianRupee className="w-5 h-5" />}
              label="Total Spent"
              value={formatPrice(totalSpent)}
              accent="default"
            />
          </div>
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab nav */}
        <div
          className="flex gap-1 bg-muted/60 p-1 rounded-lg w-fit mb-8 border border-border"
          data-ocid="dashboard.tab"
          role="tablist"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              type="button"
              data-ocid={`dashboard.${tab.id}_tab`}
              className={cn(
                "px-5 py-2 rounded-md text-sm font-semibold transition-smooth",
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm border border-border"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* My Projects tab */}
        {activeTab === "projects" && (
          <section aria-labelledby="projects-heading">
            <h2 id="projects-heading" className="sr-only">
              My Projects
            </h2>
            {orders.length === 0 ? (
              <EmptyProjects />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {orders.map((order, i) => {
                  const project = getProjectById(
                    order.projectId,
                    SAMPLE_PROJECTS,
                  );
                  if (!project) return null;
                  const session = getSessionForProject(
                    order.projectId,
                    sessions,
                  );
                  return (
                    <PurchasedProjectCard
                      key={order.id}
                      order={order}
                      project={project}
                      session={session}
                      index={i}
                    />
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* My Sessions tab */}
        {activeTab === "sessions" && (
          <section aria-labelledby="sessions-heading">
            <h2
              id="sessions-heading"
              className="text-lg font-display font-semibold text-foreground mb-5"
            >
              Expert Sessions
            </h2>
            <SessionsTable sessions={sessions} projects={SAMPLE_PROJECTS} />
          </section>
        )}
      </div>
    </div>
  );
}
