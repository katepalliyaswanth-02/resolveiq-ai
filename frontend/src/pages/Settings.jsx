import { useEffect, useState } from "react";
import {
  Bot,
  RefreshCw,
  Server,
  Database,
} from "lucide-react";

import { getHealth } from "../services/api";

export default function Settings() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(false);

  async function checkConnection() {
    setLoading(true);

    try {
      const { data } = await getHealth();
      setHealth(data);
    } catch {
      setHealth({
        status: "offline",
        model_available: false,
        available_models: [],
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkConnection();
  }, []);

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>System Settings</h1>
          <p>
            Monitor your AI engine and application configuration.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={checkConnection}
          disabled={loading}
        >
          <RefreshCw size={18} />
          {loading ? "Checking..." : "Test Connection"}
        </button>
      </div>

      <section className="panel settings-panel">
        <h3>
          <Bot size={22} /> AI Configuration
        </h3>

        {[
          ["AI Provider", "Ollama"],
          [
            "Selected Model",
            health?.selected_model || "Unavailable",
          ],
          [
            "Connection",
            health?.status || "Checking",
          ],
          [
            "Model Available",
            health
              ? health.model_available
                ? "Yes"
                : "No"
              : "Checking",
          ],
          ["Processing", "Local inference"],
        ].map(([label, value]) => (
          <div className="settings-row" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}

        <h3>Installed Models</h3>

        {health?.available_models?.map((model) => (
          <div className="analysis-item" key={model}>
            {model}
          </div>
        ))}
      </section>

      <div className="analytics-grid">
        <section className="panel">
          <Server size={25} />

          <h3>Backend API</h3>

          <p>
            {import.meta.env.VITE_API_URL ||
              "http://localhost:8000/api"}
          </p>

          <a
            href="http://localhost:8000/docs"
            target="_blank"
            rel="noreferrer"
          >
            Open API Documentation
          </a>
        </section>

        <section className="panel">
          <Database size={25} />

          <h3>Database</h3>

          <p>SQLite persistent storage</p>

          <small>
            Tickets, conversations, customers and business
            policies.
          </small>
        </section>
      </div>
    </>
  );
}