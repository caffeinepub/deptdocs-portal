import { useApplyStoredAccent } from "@/components/AdminAccentPicker";
import { Layout } from "@/components/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Toaster } from "@/components/ui/sonner";
import LoginPage from "@/pages/LoginPage";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import {
  Navigate,
  Outlet,
  createRootRoute,
  createRoute,
} from "@tanstack/react-router";
import { Suspense, createContext, lazy, useContext, useState } from "react";

const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const UploadPage = lazy(() => import("@/pages/UploadPage"));
const DocumentDetailPage = lazy(() => import("@/pages/DocumentDetailPage"));
const MembersPage = lazy(() => import("@/pages/MembersPage"));

// Search + section context for pages to read
export interface SearchContextValue {
  searchQuery: string;
  activeSectionId: bigint | null;
}
export const SearchContext = createContext<SearchContextValue>({
  searchQuery: "",
  activeSectionId: null,
});
export const useSearchContext = () => useContext(SearchContext);

const PageLoader = () => (
  <div className="flex flex-1 items-center justify-center">
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
  </div>
);

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster />
    </>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const protectedLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: () => (
    <ProtectedRoute>
      <Layout>
        {({ searchQuery, activeSectionId }) => (
          <SearchContext.Provider value={{ searchQuery, activeSectionId }}>
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </SearchContext.Provider>
        )}
      </Layout>
    </ProtectedRoute>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => protectedLayoutRoute,
  path: "/",
  component: () => <Navigate to="/dashboard" replace />,
});

const dashboardRoute = createRoute({
  getParentRoute: () => protectedLayoutRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const uploadRoute = createRoute({
  getParentRoute: () => protectedLayoutRoute,
  path: "/upload",
  component: UploadPage,
});

const documentDetailRoute = createRoute({
  getParentRoute: () => protectedLayoutRoute,
  path: "/documents/$id",
  component: DocumentDetailPage,
});

const membersRoute = createRoute({
  getParentRoute: () => protectedLayoutRoute,
  path: "/members",
  component: MembersPage,
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  protectedLayoutRoute.addChildren([
    indexRoute,
    dashboardRoute,
    uploadRoute,
    documentDetailRoute,
    membersRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  useApplyStoredAccent();
  return <RouterProvider router={router} />;
}
