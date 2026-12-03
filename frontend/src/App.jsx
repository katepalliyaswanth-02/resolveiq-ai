
import { lazy, Suspense } from "react";

import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";

// Lazy-loaded pages
const Landing = lazy(() => import("./pages/Landing"));

const Login = lazy(() => import("./pages/Login"));

const Dashboard = lazy(() => import("./pages/Dashboard"));

const AIChat = lazy(() => import("./pages/AIChat"));

const Tickets = lazy(() => import("./pages/Tickets"));

const Customers = lazy(() => import("./pages/Customers"));

const KnowledgeBase = lazy(
  () => import("./pages/KnowledgeBase")
);

const Analytics = lazy(() => import("./pages/Analytics"));

const Settings = lazy(() => import("./pages/Settings"));

// Loading screen
function LoadingScreen() {
  return (
    <div className="app-loader">

      <div className="loader-spinner" />

      <h3>ResolveIQ AI</h3>

      <p>Loading your workspace...</p>

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>

      <Suspense fallback={<LoadingScreen />}>

        <Routes>

          {/* Public routes */}

          <Route path="/" element={<Landing />} />

          <Route path="/login" element={<Login />} />

          {/* Protected routes */}

          <Route element={<ProtectedRoute />}>

            <Route element={<DashboardLayout />}>

              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

              <Route
                path="/assistant"
                element={<AIChat />}
              />

              <Route
                path="/tickets"
                element={<Tickets />}
              />

              <Route
                path="/customers"
                element={<Customers />}
              />

              <Route
                path="/knowledge"
                element={<KnowledgeBase />}
              />

              <Route
                path="/analytics"
                element={<Analytics />}
              />

              <Route
                path="/settings"
                element={<Settings />}
              />

            </Route>

          </Route>

          {/* Unknown routes */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </Suspense>

    </AuthProvider>
  );
}
