import { Link } from "react-router-dom";
import {
  BrainCircuit,
  ArrowRight,
  Bot,
  ShieldCheck,
  Zap,
  Ticket,
  BarChart3,
  BookOpen,
  CheckCircle2,
  LayoutDashboard,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "Intelligent AI Assistant",
    description:
      "Deliver intelligent, business-aware customer support using local AI.",
  },
  {
    icon: Ticket,
    title: "Smart Ticket Management",
    description:
      "Automatically classify and escalate customer issues.",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    description:
      "Understand customer sentiment and support performance.",
  },
  {
    icon: BookOpen,
    title: "Knowledge Base",
    description:
      "Connect your business policies and FAQs to your AI assistant.",
  },
  {
    icon: ShieldCheck,
    title: "Local AI Processing",
    description:
      "Process AI requests locally through the Ollama API.",
  },
  {
    icon: Zap,
    title: "Intelligent Automation",
    description:
      "Reduce repetitive support tasks with AI-powered workflows.",
  },
];

export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <BrainCircuit size={24} />
          </span>
          ResolveIQ <span>AI</span>
        </Link>

        <div className="landing-links">
          <a href="#features">Features</a>
          <a href="#technology">Technology</a>
          <a href="#how-it-works">How it works</a>
        </div>

        <Link to="/dashboard" className="primary-btn">
          Launch Workspace <ArrowRight size={17} />
        </Link>
      </nav>

      <section className="hero">
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="eyebrow">
            <Zap size={15} />
            THE NEXT GENERATION OF CUSTOMER SUPPORT
          </div>

          <h1>
            Intelligent support.
            <br />
            <span>Smarter business.</span>
          </h1>

          <p>
            Transform your customer support operations
            with intelligent automation, real-time
            analytics and locally powered artificial
            intelligence.
          </p>

          <div className="hero-actions">
            <Link to="/dashboard" className="primary-btn">
              Get Started <ArrowRight size={19} />
            </Link>

            <Link to="/assistant" className="secondary-btn">
              <Bot size={19} /> Try AI Assistant
            </Link>
          </div>

          <div className="hero-trust">
            <span>
              <CheckCircle2 size={16} /> Local AI
            </span>
            <span>
              <CheckCircle2 size={16} /> Business Intelligence
            </span>
            <span>
              <CheckCircle2 size={16} /> No cloud AI key
            </span>
          </div>
        </div>

        <div className="product-preview">
          <div className="preview-top">
            <div className="window-dots">
              <i /><i /><i />
            </div>
            <span>ResolveIQ Workspace — Preview</span>
          </div>

          <div className="preview-body">
            <div className="preview-sidebar">
              <BrainCircuit size={28} />
              <LayoutDashboard />
              <Bot />
              <Ticket />
              <BarChart3 />
              <BookOpen />
            </div>

            <div className="preview-main">
              <h3>Support Intelligence</h3>
              <p>Your entire support operation in one place.</p>

              <div className="preview-stats">
                {[
                  ["AI Assistant", "Ready"],
                  ["Ticket Management", "Smart"],
                  ["Business Analytics", "Live"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <small>{label}</small>
                    <h2>{value}</h2>
                  </div>
                ))}
              </div>

              <div className="preview-chart">
                {[30, 48, 42, 65, 55, 80, 68, 95, 76, 100].map(
                  (height, index) => (
                    <div
                      key={index}
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>
              <small>Illustrative product preview</small>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-section" id="features">
        <div className="section-heading">
          <span className="eyebrow">POWERFUL FEATURES</span>
          <h2>Everything your support team needs.</h2>
          <p>
            One intelligent platform for modern
            customer support operations.
          </p>
        </div>

        <div className="feature-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <article className="feature-card" key={title}>
              <div className="feature-icon">
                <Icon size={25} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section" id="how-it-works">
        <div className="section-heading">
          <h2>From inquiry to resolution.</h2>
        </div>

        <div className="feature-grid">
          {[
            ["01", "Receive", "Customer submits a question."],
            ["02", "Analyze", "Ollama analyzes the issue."],
            ["03", "Resolve", "AI responds or creates a ticket."],
          ].map(([number, title, description]) => (
            <article className="feature-card" key={number}>
              <span className="step-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section" id="technology">
        <div className="section-heading">
          <h2>Powered by modern technology.</h2>
        </div>

        <div className="technology-list">
          {["React", "FastAPI", "Ollama", "Llama 3.2", "SQLite"].map(
            (tech) => <span key={tech}>{tech}</span>
          )}
        </div>
      </section>

      <section className="landing-cta">
        <h2>Ready to transform your customer support?</h2>
        <p>Experience intelligent business automation.</p>
        <Link to="/dashboard" className="primary-btn">
          Launch ResolveIQ AI <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="landing-footer">
        <strong>ResolveIQ AI</strong>
        <span>Intelligent Support. Smarter Business.</span>
        <span>© {new Date().getFullYear()} ResolveIQ AI</span>
      </footer>
    </div>
  );
}