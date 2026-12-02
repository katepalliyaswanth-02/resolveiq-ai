import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import { getAnalytics } from "../services/api";

const colors = [
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#3b82f6",
];

export default function Analytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getAnalytics()
      .then((response) => setData(response.data))
      .catch(() => setError("Unable to load analytics."));
  }, []);

  if (error) return <div className="error-box">{error}</div>;
  if (!data) return <div className="loading">Loading analytics...</div>;

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Business Analytics</h1>
          <p>Measure customer support and AI performance.</p>
        </div>
      </div>

      <div className="stat-grid">
        {[
          ["Conversations", data.total_conversations],
          ["Customers", data.total_customers],
          ["Resolution Rate", `${data.resolution_rate}%`],
          ["AI Response Time", `${data.average_response_time}s`],
        ].map(([label, value]) => (
          <div className="stat-card" key={label}>
            <p>{label}</p>
            <h2>{value}</h2>
            <small>Live business data</small>
          </div>
        ))}
      </div>

      <div className="analytics-grid">
        {[
          ["Ticket Categories", data.categories],
          ["Customer Sentiment", data.sentiments],
        ].map(([title, items]) => (
          <section className="panel" key={title}>
            <h3>{title}</h3>

            {items.length ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={items}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={3}
                  >
                    {items.map((item, index) => (
                      <Cell
                        key={item.name}
                        fill={colors[index % colors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-state">No analytics data yet.</div>
            )}
          </section>
        ))}
      </div>

      <section className="panel">
        <h3>Daily Ticket Activity</h3>

        {data.daily_activity.length ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.daily_activity}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="tickets" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="empty-state">No ticket activity yet.</div>
        )}
      </section>
    </>
  );
}