import type { ProjectCategory } from "@/types";
import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatPrice(paise: number): string {
  const rupees = paise / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(rupees);
}

export function formatDate(timestamp: number): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(timestamp));
}

export function getCategoryColor(category: ProjectCategory): string {
  const map: Record<ProjectCategory, string> = {
    ecommerce: "bg-blue-50 text-blue-700 border-blue-200",
    aiml: "bg-purple-50 text-purple-700 border-purple-200",
    college: "bg-amber-50 text-amber-700 border-amber-200",
    business: "bg-emerald-50 text-emerald-700 border-emerald-200",
    other: "bg-secondary text-secondary-foreground border-border",
  };
  return map[category] ?? map.other;
}

export function getCategoryLabel(category: ProjectCategory): string {
  const map: Record<ProjectCategory, string> = {
    ecommerce: "E-Commerce",
    aiml: "AI / ML",
    college: "College Project",
    business: "Business System",
    other: "Other",
  };
  return map[category] ?? "Other";
}

export function getTechBadgeColor(tech: string): string {
  const map: Record<string, string> = {
    React: "bg-cyan-50 text-cyan-700 border-cyan-200",
    "Next.js": "bg-foreground/5 text-foreground border-border",
    "Vue.js": "bg-emerald-50 text-emerald-700 border-emerald-200",
    Angular: "bg-red-50 text-red-700 border-red-200",
    "Node.js": "bg-green-50 text-green-700 border-green-200",
    Python: "bg-blue-50 text-blue-700 border-blue-200",
    Django: "bg-green-50 text-green-700 border-green-200",
    FastAPI: "bg-teal-50 text-teal-700 border-teal-200",
    GraphQL: "bg-pink-50 text-pink-700 border-pink-200",
    TypeScript: "bg-blue-50 text-blue-700 border-blue-200",
    PostgreSQL: "bg-indigo-50 text-indigo-700 border-indigo-200",
    MongoDB: "bg-green-50 text-green-700 border-green-200",
    MySQL: "bg-orange-50 text-orange-700 border-orange-200",
    Redis: "bg-red-50 text-red-700 border-red-200",
    Stripe: "bg-violet-50 text-violet-700 border-violet-200",
    Supabase: "bg-emerald-50 text-emerald-700 border-emerald-200",
    TensorFlow: "bg-orange-50 text-orange-700 border-orange-200",
    BERT: "bg-purple-50 text-purple-700 border-purple-200",
    "AWS S3": "bg-amber-50 text-amber-700 border-amber-200",
    Express: "bg-secondary text-secondary-foreground border-border",
    Mapbox: "bg-blue-50 text-blue-700 border-blue-200",
  };
  return map[tech] ?? "bg-secondary text-secondary-foreground border-border";
}
