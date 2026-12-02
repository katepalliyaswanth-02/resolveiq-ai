import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu, RefreshCw } from "lucide-react";

import Sidebar from "../components/Sidebar";
import { getHealth } from "../services/api";

const titles = {
  "/dashboard": "Overview",
  "/assistant": "AI Assistant",
  "/tickets": "Support Tickets",
  "/customers": "Customers",
  "/knowledge": "Knowledge Base",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const [online, setOnline] = useState(false);
  const [loading, setLoading] = useState(false);

  const location = useLocation();

  async function checkHealth() {
    setLoading(true);

    try {
      const response = await getHealth();

      const data = response.data ?? response;

      setOnline(
        data.status === "online" &&
        data.model_available === true
      );
    } catch (error) {
      console.error("AI connection failed:", error);
      setOnline(false);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkHealth();

    const interval = setInterval(checkHealth, 30000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell">

      {/* Mobile Sidebar Overlay */}
      {open && (
        <div
          className="mobile-overlay"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        open={open}
        onClose={() => setOpen(false)}
      />

      {/* Main Workspace */}
      <main className="main-workspace">

        {/* Top Navigation */}
        <header className="topbar">

          <div className="topbar-left">

            <button
              type="button"
              className="icon-btn menu-button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <span>
              Workspace /{" "}
              {titles[location.pathname] || "Overview"}
            </span>

          </div>

          <div className="topbar-right">

            {/* AI Connection Status */}
            <div className="health-status">

              <span
                className={`status-dot ${
                  online ? "online" : ""
                }`}
              />

              {loading
                ? "Checking AI..."
                : online
                ? "AI Online"
                : "AI Offline"}

            </div>

            {/* Refresh Connection */}
            <button
              type="button"
              className="icon-btn"
              onClick={checkHealth}
              disabled={loading}
              aria-label="Refresh AI status"
              title="Refresh AI connection"
            >
              <RefreshCw size={18} />
            </button>

            {/* Admin Avatar */}
            <div className="avatar">AD</div>

          </div>

        </header>

        {/* Dynamic Page Content */}
        <div className="page-content">
          <Outlet />
        </div>

      </main>

    </div>
  );
}