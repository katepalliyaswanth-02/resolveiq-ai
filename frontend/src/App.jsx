import { lazy, Suspense } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

// Lazy load all application pages
const Landing = lazy(() => import("./pages/Landing"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const AIChat = lazy(() => import("./pages/AIChat"));
const Tickets = lazy(() => import("./pages/Tickets"));
const Customers = lazy(() => import("./pages/Customers"));
const KnowledgeBase = lazy(() => import("./pages/KnowledgeBase"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Settings = lazy(() => import("./pages/Settings"));

// Loading screen
function LoadingScreen() {
  return (
    <div className="app-loader">
      <div className="loader-spinner"></div>

      <h3>ResolveIQ AI</h3>

      <p>Loading your workspace...</p>
    </div>
  );
}

// Main application
export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>

      <Routes>

        {/* Public landing page */}
        <Route path="/" element={<Landing />} />

        {/* Application workspace */}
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

        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </Suspense>
  );
}