import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { SAMPLE_PROJECTS } from "@/types";
import type { PaymentMethod, Project } from "@/types";
import { useSearch } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  Code2,
  CreditCard,
  FileText,
  Landmark,
  Lock,
  ShieldCheck,
  Video,
} from "lucide-react";
import { useState } from "react";

// ─── Payment Options ──────────────────────────────────────────────────────────
interface PaymentOption {
  id: PaymentMethod;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  badge?: string;
}

const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    id: "razorpay",
    label: "Razorpay",
    subtitle: "UPI, Cards, Net Banking & Wallets",
    icon: (
      <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
        <CreditCard className="w-5 h-5 text-primary-foreground" />
      </div>
    ),
    badge: "Recommended",
  },
  {
    id: "paypal",
    label: "PayPal",
    subtitle: "Pay securely using your PayPal account",
    icon: (
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center"
        style={{ background: "#003087" }}
      >
        <span className="text-white font-bold text-sm leading-none">P</span>
      </div>
    ),
  },
  {
    id: "bank_transfer",
    label: "Bank Transfer",
    subtitle: "NEFT / RTGS / IMPS — manual confirmation",
    icon: (
      <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
        <Landmark className="w-5 h-5 text-accent-foreground" />
      </div>
    ),
  },
];

// ─── Included Items ────────────────────────────────────────────────────────────
const INCLUDED_ITEMS = [
  { icon: Code2, label: "Full Source Code" },
  { icon: FileText, label: "Documentation & README" },
  { icon: Video, label: "Live Expert Session (1hr)" },
  { icon: Building2, label: "6 months of support" },
];

// ─── Success Overlay ──────────────────────────────────────────────────────────
function SuccessOverlay({ project }: { project: Project }) {
  return (
    <div
      data-ocid="checkout.success_state"
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm px-4"
    >
      <div className="bg-card border border-border rounded-2xl shadow-xl p-8 max-w-md w-full text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9 text-accent" />
        </div>
        <h2 className="font-display text-xl font-bold text-foreground">
          Order Placed Successfully!
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          <span className="font-semibold text-foreground">{project.title}</span>{" "}
          has been added to your dashboard. Check your email for download
          instructions.
        </p>
        <a href="/dashboard">
          <Button
            data-ocid="checkout.go_dashboard_button"
            className="btn-accent w-full mt-2"
          >
            Go to Dashboard
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </a>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Checkout() {
  const search = useSearch({ strict: false }) as Record<string, string>;
  const projectId = search?.projectId as string | undefined;

  const project: Project =
    SAMPLE_PROJECTS.find((p) => p.id === projectId) ?? SAMPLE_PROJECTS[0];

  const PLATFORM_FEE = 0;
  const total = project.price + PLATFORM_FEE;

  const [selectedMethod, setSelectedMethod] =
    useState<PaymentMethod>("razorpay");
  const [showSuccess, setShowSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  function handlePayment() {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
    }, 1400);
  }

  return (
    <section
      data-ocid="checkout.page"
      className="min-h-screen bg-background py-10 px-4 sm:px-6"
    >
      {showSuccess && <SuccessOverlay project={project} />}

      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
            <Lock className="w-3.5 h-3.5" />
            <span>Secure Checkout</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Complete Your Purchase
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* ── LEFT: Order Summary ────────────────────────────────────────── */}
          <div
            data-ocid="checkout.order_summary.panel"
            className="lg:col-span-2 space-y-4"
          >
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              {/* Header */}
              <div className="px-6 py-4 border-b border-border bg-muted/30">
                <h2 className="font-display font-semibold text-base text-foreground">
                  Order Summary
                </h2>
              </div>

              {/* Project Card */}
              <div className="p-6 space-y-5">
                <div className="flex gap-4 items-start">
                  <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center shrink-0">
                    <Code2 className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-sm text-foreground leading-snug line-clamp-2">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-[10px] px-1.5 py-0.5 font-mono"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* What's Included */}
                <div className="bg-muted/40 rounded-xl p-4 space-y-2.5">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    What's Included
                  </p>
                  {INCLUDED_ITEMS.map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-md bg-accent/15 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-accent" />
                      </div>
                      <span className="text-sm text-foreground">{label}</span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Project price</span>
                    <span className="text-foreground font-medium">
                      {formatPrice(project.price)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Platform fee</span>
                    <span className="text-accent font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-border">
                    <span className="text-foreground">Total</span>
                    <span className="text-accent">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SSL Badge */}
            <div
              data-ocid="checkout.ssl_badge"
              className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 shadow-sm"
            >
              <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
              <p className="text-xs text-muted-foreground leading-snug">
                <span className="font-semibold text-foreground">
                  Secured by 256-bit SSL
                </span>{" "}
                — your payment details are encrypted and never stored.
              </p>
            </div>
          </div>

          {/* ── RIGHT: Payment ─────────────────────────────────────────────── */}
          <div
            data-ocid="checkout.payment.panel"
            className="lg:col-span-3 space-y-4"
          >
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              {/* Header */}
              <div className="px-6 py-4 border-b border-border bg-muted/30">
                <h2 className="font-display font-semibold text-base text-foreground">
                  Choose Payment Method
                </h2>
              </div>

              <div className="p-6 space-y-3">
                {/* Payment Options */}
                {PAYMENT_OPTIONS.map((option) => {
                  const isSelected = selectedMethod === option.id;
                  return (
                    <button
                      type="button"
                      key={option.id}
                      data-ocid={`checkout.payment_method.${option.id}`}
                      onClick={() => setSelectedMethod(option.id)}
                      className={cn(
                        "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-smooth text-left",
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border bg-background hover:border-primary/40 hover:bg-muted/30",
                      )}
                    >
                      {/* Radio dot */}
                      <div
                        className={cn(
                          "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-smooth",
                          isSelected
                            ? "border-primary"
                            : "border-muted-foreground/40",
                        )}
                      >
                        {isSelected && (
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        )}
                      </div>

                      {/* Icon */}
                      {option.icon}

                      {/* Labels */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-sm text-foreground">
                            {option.label}
                          </span>
                          {option.badge && (
                            <Badge className="bg-accent/15 text-accent border-accent/30 text-[10px] px-1.5 py-0 font-medium">
                              {option.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {option.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}

                {/* Bank Transfer Details (conditional) */}
                {selectedMethod === "bank_transfer" && (
                  <div
                    data-ocid="checkout.bank_transfer_info"
                    className="bg-muted/40 border border-border rounded-xl p-4 space-y-2 text-sm"
                  >
                    <p className="font-semibold text-foreground text-xs uppercase tracking-wider">
                      Bank Details
                    </p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                      <span className="text-muted-foreground">
                        Account Name
                      </span>
                      <span className="font-medium text-foreground">
                        Rachanatva Technologies
                      </span>
                      <span className="text-muted-foreground">Account No.</span>
                      <span className="font-mono font-medium text-foreground">
                        9876543210
                      </span>
                      <span className="text-muted-foreground">IFSC Code</span>
                      <span className="font-mono font-medium text-foreground">
                        HDFC0001234
                      </span>
                      <span className="text-muted-foreground">Bank</span>
                      <span className="font-medium text-foreground">
                        HDFC Bank
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground pt-1">
                      Send payment screenshot to{" "}
                      <span className="text-primary font-medium">
                        payments@rachanatva.com
                      </span>{" "}
                      to confirm your order.
                    </p>
                  </div>
                )}

                {/* CTA */}
                <div className="pt-2 space-y-3">
                  <Button
                    data-ocid="checkout.complete_payment_button"
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="btn-accent w-full h-12 text-base font-bold rounded-xl shadow-md transition-smooth disabled:opacity-70"
                  >
                    {isProcessing ? (
                      <span className="flex items-center gap-2">
                        <svg
                          aria-label="Loading"
                          role="img"
                          className="animate-spin w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <title>Loading</title>
                          <circle
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeDasharray="31.4 31.4"
                            strokeLinecap="round"
                          />
                        </svg>
                        Processing…
                      </span>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 mr-2" />
                        Complete Payment {formatPrice(total)}
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground leading-relaxed">
                    You'll receive download access immediately after payment.
                    <br />
                    By proceeding you agree to our{" "}
                    <a
                      href="/terms"
                      className="text-primary underline underline-offset-2"
                    >
                      Terms of Service
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Signals Row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Instant Access", sub: "Download immediately" },
                { label: "Secure Payment", sub: "End-to-end encrypted" },
                { label: "Expert Support", sub: "6 months included" },
              ].map(({ label, sub }) => (
                <div
                  key={label}
                  className="bg-card border border-border rounded-xl p-3 text-center"
                >
                  <p className="text-xs font-semibold text-foreground">
                    {label}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
