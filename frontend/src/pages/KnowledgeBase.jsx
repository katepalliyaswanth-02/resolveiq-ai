import { useEffect, useState } from "react";
import { BookOpen, Plus, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import {
  getKnowledge,
  createKnowledge,
  updateKnowledge,
  deleteKnowledge,
} from "../services/api";

const emptyForm = {
  title: "",
  content: "",
  category: "General",
};

export default function KnowledgeBase() {
  const [articles, setArticles] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  async function loadArticles() {
    try {
      const { data } = await getKnowledge();
      setArticles(data);
    } catch {
      toast.error("Unable to load knowledge base.");
    }
  }

  useEffect(() => { loadArticles(); }, []);

  async function handleSave(event) {
    event.preventDefault();

    try {
      if (editing) {
        await updateKnowledge(editing, form);
      } else {
        await createKnowledge(form);
      }

      toast.success("Business knowledge saved.");
      setForm(emptyForm);
      setEditing(null);
      setShowForm(false);
      loadArticles();
    } catch {
      toast.error("Unable to save article.");
    }
  }

  async function removeArticle(id) {
    if (!window.confirm("Delete this business article?")) return;

    try {
      await deleteKnowledge(id);
      toast.success("Article deleted.");
      loadArticles();
    } catch {
      toast.error("Delete failed.");
    }
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Knowledge Base</h1>
          <p>Manage the business information used by your AI.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditing(null);
            setShowForm(!showForm);
          }}
        >
          <Plus size={18} /> Add Article
        </button>
      </div>

      {showForm && (
        <form className="panel form-grid" onSubmit={handleSave}>
          <h3>{editing ? "Edit Article" : "New Article"}</h3>

          <input
            placeholder="Article title"
            value={form.title}
            required
            maxLength={200}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <textarea
            placeholder="Enter business policies or FAQ information"
            rows={6}
            value={form.content}
            required
            maxLength={5000}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />

          <button className="primary-btn">Save Article</button>
        </form>
      )}

      <div className="knowledge-grid">
        {articles.map((article) => (
          <article className="panel knowledge-card" key={article.id}>
            <div className="panel-heading">
              <div className="feature-icon">
                <BookOpen size={23} />
              </div>
              <span className="tag">{article.category}</span>
            </div>

            <h3>{article.title}</h3>
            <p>{article.content}</p>

            <div className="card-actions">
              <button
                className="outline-btn"
                onClick={() => {
                  setEditing(article.id);
                  setForm({
                    title: article.title,
                    content: article.content,
                    category: article.category,
                  });
                  setShowForm(true);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <Pencil size={16} /> Edit
              </button>

              <button
                className="danger-btn"
                onClick={() => removeArticle(article.id)}
                aria-label="Delete article"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {!articles.length && (
        <div className="panel empty-state">No business articles yet.</div>
      )}
    </>
  );
}