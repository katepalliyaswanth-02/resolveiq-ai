import { NavLink, Link } from "react-router-dom";
import {
  BrainCircuit,
  LayoutDashboard,
  Bot,
  Ticket,
  Users,
  BookOpen,
  BarChart3,
  Settings,
  ArrowLeft,
  X,
} from "lucide-react";

const navigation = [
  { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
  { name: "AI Assistant", path: "/assistant", icon: Bot },
  { name: "Support Tickets", path: "/tickets", icon: Ticket },
  { name: "Customers", path: "/customers", icon: Users },
  { name: "Knowledge Base", path: "/knowledge", icon: BookOpen },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
];

export default function Sidebar({ open, onClose }) {
  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="sidebar-brand">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <BrainCircuit size={23} />
          </span>
          ResolveIQ AI
        </Link>

        <button
          className="mobile-close icon-btn"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      <div className="workspace-label">
        BUSINESS WORKSPACE
      </div>

      <nav className="sidebar-nav">
        {navigation.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onClose}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon size={19} />
            <span>{name}</span>
          </NavLink>
        ))}

        <div className="workspace-label">MANAGEMENT</div>

        <NavLink
          to="/settings"
          onClick={onClose}
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <Settings size={19} />
          Settings
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="local-ai-card">
          <Bot size={22} />
          <strong>Local AI Engine</strong>
          <small>Powered by Ollama</small>
        </div>

        <Link to="/" className="nav-item">
          <ArrowLeft size={18} /> Back to Website
        </Link>
      </div>
    </aside>
  );
}