import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Ticket,
  CheckCircle2,
  Bot,
  Clock,
  ArrowRight,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { getAnalytics, getTickets } from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getAnalytics(), getTickets()])
      .then(([analytics, ticketResponse]) => {
        setStats(analytics.data);
        setTickets(ticketResponse.data);
      })
      .catch(() => setError("Unable to connect to backend."));
  }, []);

  if (error) return <div className="error-box">{error}</div>;

  if (!stats) return <div className="loading">Loading dashboard...</div>;

  const cards = [
    {
      label: "Total Tickets",
      value: stats.total_tickets,
      icon: Ticket,
      color: "purple",
    },
    {
      label: "Resolved Tickets",
      value: stats.resolved_tickets,
      icon: CheckCircle2,
      color: "green",
    },
    {
      label: "AI Generated Tickets",
      value: stats.ai_generated_tickets,
      icon: Bot,
      color: "blue",
    },
    {
      label: "Avg. AI Response",
      value: `${stats.average_response_time}s`,
      icon: Clock,
      color: "orange",
    },
  ];

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="overline">BUSINESS OVERVIEW</div>
          <h1>Welcome back, Admin</h1>
          <p>Monitor your customer support operations.</p>
        </div>

        <Link to="/assistant" className="primary-btn">
          <Bot size={18} /> Open AI Assistant
        </Link>
      </div>

      <div className="stat-grid">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div className="stat-card" key={label}>
            <div className={`stat-icon ${color}`}>
              <Icon size={23} />
            </div>
            <p>{label}</p>
            <h2>{value}</h2>
            <small>Live database statistics</small>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <h3>Support Activity</h3>
          <p>Daily ticket generation</p>

          {stats.daily_activity.length ? (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={stats.daily_activity}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="tickets"
                  stroke="#6366f1"
                  fill="#e0e7ff"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state">No ticket activity yet.</div>
          )}
        </section>

        <section className="panel">
          <h3>Resolution Rate</h3>
          <p>Overall support performance</p>

          <div
            className="resolution-ring"
            style={{
              background: `conic-gradient(
                #6366f1 ${stats.resolution_rate}%,
                #e8eaf2 0
              )`,
            }}
          >
            <div>
              <h2>{stats.resolution_rate}%</h2>
              <small>Resolved</small>
            </div>
          </div>

          <div className="summary-row">
            <span>Open tickets</span>
            <strong>{stats.open_tickets}</strong>
          </div>

          <div className="summary-row">
            <span>Pending tickets</span>
            <strong>{stats.pending_tickets}</strong>
          </div>
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <h3>Recent Support Tickets</h3>

          <Link to="/tickets" className="text-link">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Subject</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {tickets.slice(0, 5).map((ticket) => (
                <tr key={ticket.id}>
                  <td>#TK-{ticket.id}</td>
                  <td>{ticket.subject}</td>
                  <td>{ticket.category}</td>
                  <td>
                    <span className={`tag ${ticket.priority.toLowerCase()}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`tag ${ticket.status.toLowerCase()}`}>
                      {ticket.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!tickets.length && (
            <div className="empty-state">No support tickets yet.</div>
          )}
        </div>
      </section>
    </>
  );
}