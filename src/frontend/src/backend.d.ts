import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type Timestamp = bigint;
export interface Session {
    id: SessionId;
    status: SessionStatus;
    userId: UserId;
    meetingLink?: string;
    projectId: ProjectId;
    scheduledAt?: Timestamp;
}
export interface ProjectFilters {
    maxPrice?: bigint;
    category?: ProjectCategory;
    minPrice?: bigint;
    techStack?: string;
}
export type ProjectId = string;
export type SessionId = string;
export interface Project {
    id: ProjectId;
    title: string;
    features: Array<string>;
    isPremium: boolean;
    description: string;
    category: ProjectCategory;
    downloadCount: bigint;
    rating: number;
    price: bigint;
    techStack: Array<string>;
}
export interface Order {
    id: OrderId;
    status: OrderStatus;
    paymentMethod: string;
    userId: UserId;
    createdAt: Timestamp;
    projectId: ProjectId;
    amount: bigint;
}
export type OrderId = string;
export enum OrderStatus {
    pending = "pending",
    completed = "completed",
    refunded = "refunded"
}
export enum ProjectCategory {
    other = "other",
    aiml = "aiml",
    business = "business",
    college = "college",
    ecommerce = "ecommerce"
}
export enum SessionStatus {
    scheduled = "scheduled",
    pending = "pending",
    completed = "completed"
}
export interface backendInterface {
    bookSession(projectId: ProjectId): Promise<Session>;
    createOrder(projectId: ProjectId, paymentMethod: string): Promise<Order>;
    getAllOrders(): Promise<Array<Order>>;
    getAllSessions(): Promise<Array<Session>>;
    getCategories(): Promise<Array<string>>;
    getFeaturedProjects(): Promise<Array<Project>>;
    getProjectById(id: ProjectId): Promise<Project | null>;
    getProjects(filters: ProjectFilters): Promise<Array<Project>>;
    getUserOrders(userId: UserId): Promise<Array<Order>>;
    getUserSessions(userId: UserId): Promise<Array<Session>>;
    updateSessionLink(sessionId: SessionId, link: string): Promise<boolean>;
}
