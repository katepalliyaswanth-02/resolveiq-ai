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

  const location = useLocation();

  async function checkHealth() {
    try {
      const { data } = await getHealth();

      setOnline(
        data.status === "online" &&
        data.model_available
      );
    } catch {
      setOnline(false);
    }
  }

  useEffect(() => {
    checkHealth();

    const interval = setInterval(checkHealth, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-shell">

      {open && (
        <div
          className="mobile-overlay"
          onClick={() => setOpen(false)}
        />
      )}

      <Sidebar
        open={open}
        onClose={() => setOpen(false)}
      />

      <main className="main-workspace">

        <header className="topbar">

          <div className="topbar-left">

            <button
              className="icon-btn menu-button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <span>
              Workspace / {titles[location.pathname] || "Overview"}
            </span>

          </div>

          <div className="topbar-right">

            <div className="health-status">

              <span
                className={`status-dot ${
                  online ? "online" : ""
                }`}
              />

              {online ? "AI Online" : "AI Offline"}

            </div>

            <button
              className="icon-btn"
              onClick={checkHealth}
              aria-label="Refresh AI status"
            >
              <RefreshCw size={18} />
            </button>

            <div className="avatar">AD</div>

          </div>

        </header>

        <div className="page-content">
          <Outlet />
        </div>

      </main>

    </div>
  );
}