
import { useState } from "react";

import {
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

import {
  BrainCircuit,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import "./Login.css";

export default function Login() {
  const { login, isAuthenticated, loading: authLoading } =
    useAuth();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (authLoading) {
    return (
      <div className="app-loader">
        <div className="loader-spinner" />
        <p>Checking your session...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(email.trim(), password);

      navigate("/dashboard", {
        replace: true,
      });
    } catch (err) {
      const detail = err.response?.data?.detail;

      setError(
        typeof detail === "string"
          ? detail
          : err.response
          ? "Login failed. Check your credentials."
          : "Cannot reach the backend server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ri-login-page">
      <section className="ri-login-brand">

        <div className="ri-brand-logo">
          <BrainCircuit size={34} />
          <span>ResolveIQ AI</span>
        </div>

        <div className="ri-brand-content">

          <div className="ri-login-tag">
            INTELLIGENT CUSTOMER SUPPORT
          </div>

          <h1>
            Smarter support.
            <br />
            Faster resolutions.
          </h1>

          <p>
            Manage customer conversations, automate
            support tickets and deliver intelligent
            responses from one powerful workspace.
          </p>

          <div className="ri-login-benefits">

            <div>
              <CheckCircle2 size={20} />
              AI-powered customer support
            </div>

            <div>
              <CheckCircle2 size={20} />
              Intelligent ticket management
            </div>

            <div>
              <CheckCircle2 size={20} />
              Real-time business analytics
            </div>

            <div>
              <CheckCircle2 size={20} />
              Secure workspace authentication
            </div>

          </div>

        </div>

        <footer>
          © {new Date().getFullYear()} ResolveIQ AI
        </footer>

      </section>

      <section className="ri-login-panel">

        <div className="ri-login-card">

          <Link to="/" className="ri-back-link">
            ← Back to website
          </Link>

          <div className="ri-login-icon">
            <ShieldCheck size={30} />
          </div>

          <h2>Welcome back</h2>

          <p className="ri-login-description">
            Sign in to your ResolveIQ AI workspace.
          </p>

          {error && (
            <div className="ri-login-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <label htmlFor="login-email">
              Email address
            </label>

            <div className="ri-input-group">

              <Mail size={19} />

              <input
                id="login-email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

            </div>

            <label htmlFor="login-password">
              Password
            </label>

            <div className="ri-input-group">

              <LockKeyhole size={19} />

              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="ri-password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>

            </div>

            <button
              type="submit"
              className="ri-login-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="ri-spin"
                  />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to workspace
                  <ArrowRight size={20} />
                </>
              )}
            </button>

          </form>

          <div className="ri-security-note">
            <ShieldCheck size={16} />
            Secured with JWT authentication
          </div>

        </div>

      </section>
    </div>
  );
}
