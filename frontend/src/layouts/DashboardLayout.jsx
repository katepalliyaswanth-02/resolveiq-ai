
import { useEffect, useState } from "react";

import {
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Menu,
  RefreshCw,
  LogOut,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import { getHealth } from "../services/api";

import { useAuth } from "../context/AuthContext";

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

  const [provider, setProvider] = useState("");

  const [healthError, setHealthError] = useState(false);

  const location = useLocation();

  const navigate = useNavigate();

  const { user, logout } = useAuth();

  async function checkHealth() {
    setLoading(true);
    setHealthError(false);

    try {
      const response = await getHealth();

      const data = response.data ?? response;

      setOnline(
        data.status === "online" &&
        data.model_available === true
      );

      setProvider(data.provider || "");
    } catch (error) {
      console.error("AI connection failed:", error);

      setOnline(false);
      setHealthError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkHealth();

    const interval = setInterval(
      checkHealth,
      30000
    );

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  function handleLogout() {
    logout();

    navigate("/login", {
      replace: true,
    });
  }

  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((name) => name[0])
      .join("")
      .toUpperCase() || "U";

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

            {/* AI Status */}

            <div className="health-status">

              <span
                className={`status-dot ${
                  online ? "online" : ""
                }`}
              />

              {loading
                ? "Checking AI..."
                : healthError
                ? "AI status unavailable"
                : online
                ? `${provider ? provider.toUpperCase() : "AI"} Online`
                : "AI Offline"}

            </div>

            {/* Refresh */}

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

            {/* User Avatar */}

            <div
              className="avatar"
              title={`${user?.name || "User"} - ${
                user?.role || "agent"
              }`}
            >
              {initials}
            </div>

            {/* Logout */}

            <button
              type="button"
              className="icon-btn"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
            >
              <LogOut size={19} />
            </button>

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
