// ─── Core IDs ────────────────────────────────────────────────────────────────
export type ProjectId = string;
export type OrderId = string;
export type SessionId = string;
export type UserId = string;

// ─── Enums ────────────────────────────────────────────────────────────────────
export type ProjectCategory =
  | "ecommerce"
  | "aiml"
  | "college"
  | "business"
  | "other";
export type OrderStatus = "pending" | "completed" | "refunded";
export type SessionStatus = "pending" | "scheduled" | "completed";
export type PaymentMethod = "razorpay" | "paypal" | "bank_transfer";

// ─── Domain Types ─────────────────────────────────────────────────────────────
export interface Project {
  id: ProjectId;
  title: string;
  description: string;
  price: number; // in paise (₹100 = 10000)
  category: ProjectCategory;
  techStack: string[];
  features: string[];
  isPremium: boolean;
  rating: number;
  downloadCount: number;
  imageUrl?: string;
}

export interface Order {
  id: OrderId;
  userId: UserId;
  projectId: ProjectId;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  amount: number;
  createdAt: number;
}

export interface Session {
  id: SessionId;
  userId: UserId;
  projectId: ProjectId;
  status: SessionStatus;
  meetingLink?: string;
  scheduledAt?: number;
}

export interface UserProfile {
  id: UserId;
  principal: string;
  email: string;
  name: string;
  purchasedProjects: ProjectId[];
}

// ─── UI Types ─────────────────────────────────────────────────────────────────
export interface ProjectFilters {
  category?: ProjectCategory | "all";
  minPrice?: number;
  maxPrice?: number;
  techStack?: string[];
  searchQuery?: string;
}

// ─── Sample Data ──────────────────────────────────────────────────────────────
export const SAMPLE_PROJECTS: Project[] = [
  {
    id: "proj-001",
    title: "AI-Powered Analytics Dashboard",
    description:
      "Full-stack analytics platform with real-time charts, ML insights, and interactive reports for business intelligence.",
    price: 129900,
    category: "aiml",
    techStack: ["React", "Node.js", "GraphQL", "TensorFlow"],
    features: [
      "Real-time data visualization",
      "ML-powered predictions",
      "Custom report builder",
      "Export to PDF/CSV",
    ],
    isPremium: true,
    rating: 4.9,
    downloadCount: 342,
  },
  {
    id: "proj-002",
    title: "E-Commerce PWA Template",
    description:
      "Production-ready Progressive Web App for online stores with cart, payments, and admin panel included.",
    price: 95000,
    category: "ecommerce",
    techStack: ["React", "Node.js", "GraphQL", "Stripe"],
    features: [
      "PWA with offline support",
      "Stripe & Razorpay payments",
      "Admin dashboard",
      "Inventory management",
    ],
    isPremium: false,
    rating: 4.7,
    downloadCount: 521,
  },
  {
    id: "proj-003",
    title: "No-Code CRM Platform",
    description:
      "Customizable CRM system for SMBs — manage leads, deals, and customer interactions without writing code.",
    price: 180000,
    category: "business",
    techStack: ["Python", "FastAPI", "React", "PostgreSQL"],
    features: [
      "Lead pipeline management",
      "Email automation",
      "Custom fields",
      "Team collaboration",
    ],
    isPremium: true,
    rating: 4.8,
    downloadCount: 198,
  },
  {
    id: "proj-004",
    title: "College ERP System",
    description:
      "Complete ERP for colleges — attendance, marks, timetable, fee management, and student portal.",
    price: 75000,
    category: "college",
    techStack: ["React", "Django", "MySQL", "Redis"],
    features: [
      "Attendance tracking",
      "Grade management",
      "Fee portal",
      "Exam scheduling",
    ],
    isPremium: false,
    rating: 4.6,
    downloadCount: 867,
  },
  {
    id: "proj-005",
    title: "Real Estate Marketplace",
    description:
      "Full-stack property listing platform with map integration, virtual tours, and agent dashboards.",
    price: 155000,
    category: "business",
    techStack: ["Next.js", "Supabase", "TypeScript", "Mapbox"],
    features: [
      "Property listings with maps",
      "Virtual tour integration",
      "Agent portal",
      "Mortgage calculator",
    ],
    isPremium: true,
    rating: 4.7,
    downloadCount: 156,
  },
  {
    id: "proj-006",
    title: "ML Sentiment Analyzer",
    description:
      "NLP-powered sentiment analysis tool for social media and product reviews with dashboard and API.",
    price: 88000,
    category: "aiml",
    techStack: ["Python", "FastAPI", "React", "BERT"],
    features: [
      "Real-time sentiment detection",
      "Batch processing API",
      "Visual analytics",
      "Export reports",
    ],
    isPremium: false,
    rating: 4.5,
    downloadCount: 423,
  },
  {
    id: "proj-007",
    title: "Inventory Management System",
    description:
      "Smart inventory tracker with barcode scanning, low-stock alerts, and supplier management for retail.",
    price: 69000,
    category: "ecommerce",
    techStack: ["Vue.js", "Node.js", "MongoDB", "Express"],
    features: [
      "Barcode / QR scanning",
      "Low-stock alerts",
      "Supplier portal",
      "Purchase orders",
    ],
    isPremium: false,
    rating: 4.4,
    downloadCount: 634,
  },
  {
    id: "proj-008",
    title: "Online Learning Platform",
    description:
      "LMS with video courses, quizzes, certificates, and instructor dashboards — ready to deploy and brand.",
    price: 120000,
    category: "college",
    techStack: ["React", "Node.js", "AWS S3", "Stripe"],
    features: [
      "Video course hosting",
      "Quiz & assessments",
      "Certificates",
      "Instructor analytics",
    ],
    isPremium: true,
    rating: 4.8,
    downloadCount: 289,
  },
];

export const SAMPLE_ORDERS: Order[] = [
  {
    id: "ord-001",
    userId: "user-001",
    projectId: "proj-001",
    status: "completed",
    paymentMethod: "razorpay",
    amount: 129900,
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
  {
    id: "ord-002",
    userId: "user-001",
    projectId: "proj-004",
    status: "completed",
    paymentMethod: "paypal",
    amount: 75000,
    createdAt: Date.now() - 14 * 24 * 60 * 60 * 1000,
  },
];

export const SAMPLE_SESSIONS: Session[] = [
  {
    id: "sess-001",
    userId: "user-001",
    projectId: "proj-001",
    status: "scheduled",
    meetingLink: "https://meet.google.com/abc-defg-hij",
    scheduledAt: Date.now() + 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: "sess-002",
    userId: "user-001",
    projectId: "proj-004",
    status: "pending",
  },
];
