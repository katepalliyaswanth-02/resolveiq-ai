import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Send,
  Plus,
  Sparkles,
  User,
  Ticket,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  sendMessage,
  getConversations,
} from "../services/api";

const suggestions = [
  "What is your refund policy?",
  "How long does delivery take?",
  "My payment was deducted twice.",
  "What are your support hours?",
];

export default function AIChat() {
  const [sessionId, setSessionId] = useState(() => {
    const id = localStorage.getItem("resolveiq-session")
      || crypto.randomUUID();

    localStorage.setItem("resolveiq-session", id);
    return id;
  });

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const bottomRef = useRef(null);

  useEffect(() => {
    let active = true;

    getConversations(sessionId)
      .then(({ data }) => {
        if (!active) return;

        setMessages(
          data.flatMap((item) => [
            { role: "user", content: item.message },
            { role: "assistant", content: item.reply },
          ])
        );
      })
      .catch(() => toast.error("Could not load chat history."));

    return () => { active = false; };
  }, [sessionId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend(text = input) {
    if (!text.trim() || loading) return;

    const message = text.trim();

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message },
    ]);

    setInput("");
    setLoading(true);

    try {
      const { data } = await sendMessage({
        message,
        session_id: sessionId,
        customer_id: null,
      });

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.reply },
      ]);

      setAnalysis(data);

      if (data.ticket_id) {
        toast.success(`Ticket #TK-${data.ticket_id} created`);
      }
    } catch (error) {
      const detail = error.response?.data?.detail;

      toast.error(
        typeof detail === "string" ? detail : "AI request failed."
      );

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: "The AI service could not complete this request. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function newConversation() {
    if (loading) return;

    const id = crypto.randomUUID();

    localStorage.setItem("resolveiq-session", id);

    setSessionId(id);
    setMessages([]);
    setAnalysis(null);
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="overline">AI WORKSPACE</div>
          <h1>AI Support Assistant</h1>
          <p>Intelligent customer conversations powered by Ollama.</p>
        </div>

        <button
          className="primary-btn"
          onClick={newConversation}
          disabled={loading}
        >
          <Plus size={18} /> New Conversation
        </button>
      </div>

      <div className="chat-layout">
        <section className="panel chat-panel">
          <div className="chat-header">
            <div className="bot-avatar"><Bot /></div>
            <div>
              <strong>ResolveIQ Assistant</strong>
              <p>Local AI · Business-aware support</p>
            </div>
          </div>

          <div className="chat-messages">
            {!messages.length && (
              <div className="chat-welcome">
                <div className="welcome-icon">
                  <Sparkles size={35} />
                </div>
                <h2>How can I help you today?</h2>
                <p>Ask a question about our business or services.</p>

                <div className="suggestion-grid">
                  {suggestions.map((question) => (
                    <button
                      key={question}
                      onClick={() => handleSend(question)}
                      disabled={loading}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                className={`message-row ${message.role}`}
                key={index}
              >
                <div className="message-avatar">
                  {message.role === "assistant" ? (
                    <Bot size={19} />
                  ) : (
                    <User size={19} />
                  )}
                </div>

                <div className="message-bubble">
                  {message.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="typing-indicator">
                <span /><span /><span />
                AI is analyzing your request...
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form
            className="chat-input"
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your customer support message..."
              maxLength={4000}
            />

            <button
              className="primary-btn"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </form>
        </section>

        <section className="panel intelligence-panel">
          <h3><Sparkles size={20} /> AI Intelligence</h3>
          <p>Real-time conversation analysis</p>

          {analysis ? (
            <>
              {[
                ["Category", analysis.category],
                ["Sentiment", analysis.sentiment],
                ["Priority", analysis.priority],
                ["Response Time", `${analysis.response_time}s`],
                [
                  "Escalation",
                  analysis.requires_ticket ? "Required" : "Not required",
                ],
              ].map(([label, value]) => (
                <div className="analysis-item" key={label}>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </div>
              ))}

              <div className="analysis-item">
                <small>AI Summary</small>
                <p>{analysis.summary}</p>
              </div>

              {analysis.ticket_id && (
                <div className="ticket-notice">
                  <Ticket size={20} />
                  Ticket #TK-{analysis.ticket_id} created
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              Send a message to view AI insights.
            </div>
          )}
        </section>
      </div>
    </>
  );
}