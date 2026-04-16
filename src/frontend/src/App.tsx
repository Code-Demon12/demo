import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import Admin from "@/pages/Admin";
import Checkout from "@/pages/Checkout";
import Dashboard from "@/pages/Dashboard";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import ProjectDetails from "@/pages/ProjectDetails";
import Projects from "@/pages/Projects";
import Register from "@/pages/Register";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense } from "react";

// ─── Page Fallback ────────────────────────────────────────────────────────────
function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
      <Skeleton className="h-10 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-64 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}

// ─── Layouts ──────────────────────────────────────────────────────────────────
function AuthLayout() {
  return (
    <Layout hideFooter>
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

function DefaultLayout() {
  return (
    <Layout>
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

// ─── Routes ───────────────────────────────────────────────────────────────────
const rootRoute = createRootRoute();

const defaultLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "default-layout",
  component: DefaultLayout,
});

const authLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "auth-layout",
  component: AuthLayout,
});

const homeRoute = createRoute({
  getParentRoute: () => defaultLayoutRoute,
  path: "/",
  component: Home,
});

const projectsRoute = createRoute({
  getParentRoute: () => defaultLayoutRoute,
  path: "/projects",
  component: Projects,
});

const projectDetailsRoute = createRoute({
  getParentRoute: () => defaultLayoutRoute,
  path: "/projects/$id",
  component: ProjectDetails,
});

const checkoutRoute = createRoute({
  getParentRoute: () => defaultLayoutRoute,
  path: "/checkout",
  component: Checkout,
});

const dashboardRoute = createRoute({
  getParentRoute: () => defaultLayoutRoute,
  path: "/dashboard",
  component: Dashboard,
});

const adminRoute = createRoute({
  getParentRoute: () => defaultLayoutRoute,
  path: "/admin",
  component: Admin,
});

const loginRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: "/login",
  component: Login,
});

const registerRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: "/register",
  component: Register,
});

const routeTree = rootRoute.addChildren([
  defaultLayoutRoute.addChildren([
    homeRoute,
    projectsRoute,
    projectDetailsRoute,
    checkoutRoute,
    dashboardRoute,
    adminRoute,
  ]),
  authLayoutRoute.addChildren([loginRoute, registerRoute]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return <RouterProvider router={router} />;
}
