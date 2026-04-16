import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import {
  type Order,
  type OrderStatus,
  SAMPLE_ORDERS,
  SAMPLE_PROJECTS,
  SAMPLE_SESSIONS,
  type Session,
  type SessionStatus,
} from "@/types";
import {
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  LayoutDashboard,
  Link2,
  ShieldAlert,
  Video,
} from "lucide-react";
import { useState } from "react";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getProjectById(id: string) {
  return SAMPLE_PROJECTS.find((p) => p.id === id);
}

function mockEmail(userId: string): string {
  const map: Record<string, string> = {
    "user-001": "priya.sharma@gmail.com",
    "user-002": "rahul.dev@outlook.com",
    "user-003": "anita.business@yahoo.com",
  };
  return map[userId] ?? `${userId}@example.com`;
}

// ─── Status Badges ────────────────────────────────────────────────────────────
function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const cfg: Record<OrderStatus, { label: string; className: string }> = {
    pending: {
      label: "Pending",
      className: "bg-amber-50 text-amber-700 border-amber-200",
    },
    completed: {
      label: "Completed",
      className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    refunded: {
      label: "Refunded",
      className: "bg-red-50 text-red-700 border-red-200",
    },
  };
  const { label, className } = cfg[status];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
        className,
      )}
    >
      {label}
    </span>
  );
}

function SessionStatusBadge({ status }: { status: SessionStatus }) {
  const cfg: Record<SessionStatus, { label: string; className: string }> = {
    pending: {
      label: "Pending",
      className: "bg-amber-50 text-amber-700 border-amber-200",
    },
    scheduled: {
      label: "Scheduled",
      className: "bg-blue-50 text-blue-700 border-blue-200",
    },
    completed: {
      label: "Completed",
      className: "bg-secondary text-secondary-foreground border-border",
    },
  };
  const { label, className } = cfg[status];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
        className,
      )}
    >
      {label}
    </span>
  );
}

function PaymentMethodBadge({ method }: { method: Order["paymentMethod"] }) {
  const labels: Record<Order["paymentMethod"], string> = {
    razorpay: "Razorpay",
    paypal: "PayPal",
    bank_transfer: "Bank Transfer",
  };
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
      {labels[method]}
    </span>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: number | string;
  accent?: "blue" | "green" | "amber";
}) {
  const accentMap = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };
  const iconClass = accent ? accentMap[accent] : "bg-secondary text-foreground";
  return (
    <div className="bg-card border border-border rounded-lg px-5 py-4 flex items-center gap-4">
      <div className={cn("p-2 rounded-lg", iconClass)}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
          {label}
        </p>
        <p className="text-2xl font-bold text-foreground font-display leading-tight">
          {value}
        </p>
      </div>
    </div>
  );
}

// ─── Orders Section ───────────────────────────────────────────────────────────
function OrdersSection({ orders }: { orders: Order[] }) {
  return (
    <section data-ocid="admin.orders_section">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-xl font-bold font-display text-foreground">
          All Orders
        </h2>
        <Badge
          variant="secondary"
          className="rounded-full px-2.5"
          data-ocid="admin.orders_count_badge"
        >
          {orders.length}
        </Badge>
      </div>

      {orders.length === 0 ? (
        <div
          className="py-16 text-center text-muted-foreground bg-card border border-border rounded-lg"
          data-ocid="admin.orders.empty_state"
        >
          No orders yet.
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-ocid="admin.orders_table">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Order ID
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Customer
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Project
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Amount
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Payment
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, idx) => {
                  const project = getProjectById(order.projectId);
                  return (
                    <tr
                      key={order.id}
                      className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                      data-ocid={`admin.orders_table.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                        {order.id}
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {mockEmail(order.userId)}
                      </td>
                      <td className="px-4 py-3 text-foreground font-medium max-w-[180px] truncate">
                        {project?.title ?? order.projectId}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-foreground tabular-nums">
                        {formatPrice(order.amount)}
                      </td>
                      <td className="px-4 py-3">
                        <PaymentMethodBadge method={order.paymentMethod} />
                      </td>
                      <td className="px-4 py-3">
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {formatDate(order.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Sessions Section ─────────────────────────────────────────────────────────
function SessionsSection({ sessions }: { sessions: Session[] }) {
  const [links, setLinks] = useState<Record<string, string>>(() =>
    Object.fromEntries(sessions.map((s) => [s.id, s.meetingLink ?? ""])),
  );
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  function handleSave(sessionId: string) {
    setSaved((prev) => ({ ...prev, [sessionId]: true }));
    setTimeout(
      () => setSaved((prev) => ({ ...prev, [sessionId]: false })),
      2500,
    );
  }

  return (
    <section data-ocid="admin.sessions_section">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-xl font-bold font-display text-foreground">
          All Sessions
        </h2>
        <Badge
          variant="secondary"
          className="rounded-full px-2.5"
          data-ocid="admin.sessions_count_badge"
        >
          {sessions.length}
        </Badge>
      </div>

      {sessions.length === 0 ? (
        <div
          className="py-16 text-center text-muted-foreground bg-card border border-border rounded-lg"
          data-ocid="admin.sessions.empty_state"
        >
          No sessions yet.
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-ocid="admin.sessions_table">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Session ID
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Customer
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Project
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Scheduled
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Meeting Link
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {sessions.map((session, idx) => {
                  const project = getProjectById(session.projectId);
                  const link = links[session.id] ?? "";
                  const isSaved = saved[session.id] ?? false;

                  return (
                    <tr
                      key={session.id}
                      className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                      data-ocid={`admin.sessions_table.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                        {session.id}
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {mockEmail(session.userId)}
                      </td>
                      <td className="px-4 py-3 text-foreground font-medium max-w-[160px] truncate">
                        {project?.title ?? session.projectId}
                      </td>
                      <td className="px-4 py-3">
                        <SessionStatusBadge status={session.status} />
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {session.scheduledAt
                          ? formatDate(session.scheduledAt)
                          : "—"}
                      </td>
                      <td className="px-4 py-3">
                        {link ? (
                          <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-primary hover:underline text-xs font-medium"
                            data-ocid={`admin.sessions_table.meeting_link.${idx + 1}`}
                          >
                            <ExternalLink className="w-3 h-3" />
                            Open
                          </a>
                        ) : (
                          <span className="text-muted-foreground text-xs italic">
                            Not set
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 min-w-[220px]">
                          <Input
                            placeholder="Paste meeting link…"
                            value={link}
                            onChange={(e) =>
                              setLinks((prev) => ({
                                ...prev,
                                [session.id]: e.target.value,
                              }))
                            }
                            className="h-7 text-xs flex-1 min-w-0"
                            data-ocid={`admin.sessions_table.meeting_link_input.${idx + 1}`}
                          />
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-xs px-2.5 whitespace-nowrap shrink-0"
                            onClick={() => handleSave(session.id)}
                            data-ocid={`admin.sessions_table.save_button.${idx + 1}`}
                          >
                            {isSaved ? (
                              <span className="flex items-center gap-1 text-emerald-600">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Saved!
                              </span>
                            ) : (
                              "Save"
                            )}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Admin Page ───────────────────────────────────────────────────────────────
type AdminSection = "orders" | "sessions";

export default function Admin() {
  const [activeSection, setActiveSection] = useState<AdminSection>("orders");

  const pendingSessions = SAMPLE_SESSIONS.filter(
    (s) => s.status === "pending",
  ).length;

  const navItems: {
    id: AdminSection;
    label: string;
    icon: React.ElementType;
    count: number;
  }[] = [
    {
      id: "orders",
      label: "Orders",
      icon: ClipboardList,
      count: SAMPLE_ORDERS.length,
    },
    {
      id: "sessions",
      label: "Sessions",
      icon: Video,
      count: SAMPLE_SESSIONS.length,
    },
  ];

  return (
    <div className="min-h-screen bg-background" data-ocid="admin.page">
      {/* ── Top Bar ──────────────────────────────────────────────────────── */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-5 h-5 text-primary" />
            <span className="font-bold text-lg font-display text-foreground">
              Admin Panel
            </span>
          </div>
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200"
            data-ocid="admin.admin_badge"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Rachanatva Admin
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ── Stats Row ────────────────────────────────────────────────── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
          data-ocid="admin.stats_section"
        >
          <StatCard
            icon={ClipboardList}
            label="Total Orders"
            value={SAMPLE_ORDERS.length}
            accent="blue"
          />
          <StatCard
            icon={Video}
            label="Total Sessions"
            value={SAMPLE_SESSIONS.length}
            accent="green"
          />
          <StatCard
            icon={Link2}
            label="Pending Sessions"
            value={pendingSessions}
            accent="amber"
          />
        </div>

        {/* ── Body: Sidebar + Content ───────────────────────────────────── */}
        <div className="flex gap-6 items-start">
          {/* Sidebar */}
          <aside
            className="w-44 shrink-0 bg-card border border-border rounded-lg overflow-hidden"
            data-ocid="admin.sidebar"
          >
            <p className="px-4 pt-4 pb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Navigation
            </p>
            <nav className="pb-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSection(item.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium transition-colors text-left",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted",
                    )}
                    data-ocid={`admin.sidebar_nav.${item.id}`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        "text-xs rounded-full px-1.5 py-0.5 font-semibold leading-none",
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0" data-ocid="admin.content_area">
            {activeSection === "orders" && (
              <OrdersSection orders={SAMPLE_ORDERS} />
            )}
            {activeSection === "sessions" && (
              <SessionsSection sessions={SAMPLE_SESSIONS} />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
