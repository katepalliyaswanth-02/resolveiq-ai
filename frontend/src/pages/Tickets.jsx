import { useEffect, useState } from "react";
import { Plus, Search, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import {
  getTickets,
  createTicket,
  updateTicket,
  deleteTicket,
} from "../services/api";

const initialForm = {
  subject: "",
  description: "",
  category: "General",
  priority: "Medium",
};

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);

  async function loadTickets() {
    try {
      const { data } = await getTickets();
      setTickets(data);
    } catch {
      toast.error("Unable to load tickets.");
    }
  }

  useEffect(() => { loadTickets(); }, []);

  async function handleCreate(event) {
    event.preventDefault();

    try {
      await createTicket(form);
      toast.success("Ticket created successfully.");
      setForm(initialForm);
      setShowForm(false);
      loadTickets();
    } catch {
      toast.error("Ticket creation failed.");
    }
  }

  async function handleUpdate(id, value) {
    try {
      await updateTicket(id, { status: value });
      toast.success("Ticket updated.");
      loadTickets();
    } catch {
      toast.error("Update failed.");
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this ticket?")) return;

    try {
      await deleteTicket(id);
      toast.success("Ticket deleted.");
      loadTickets();
    } catch {
      toast.error("Delete failed.");
    }
  }

  const filtered = tickets.filter((ticket) =>
    `${ticket.subject} ${ticket.category} ${ticket.id}`
      .toLowerCase()
      .includes(search.toLowerCase()) &&
    (status === "All" || ticket.status === status)
  );

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Support Tickets</h1>
          <p>Manage customer issues and AI-generated requests.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} /> New Ticket
        </button>
      </div>

      {showForm && (
        <form className="panel form-grid" onSubmit={handleCreate}>
          <h3>Create Support Ticket</h3>

          <input
            placeholder="Ticket subject"
            value={form.subject}
            maxLength={200}
            required
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />

          <textarea
            placeholder="Describe the issue"
            value={form.description}
            maxLength={4000}
            required
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button className="primary-btn">Create Ticket</button>
        </form>
      )}

      <section className="panel">
        <div className="toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search tickets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {["All", "Open", "Pending", "Resolved"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Subject</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Source</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((ticket) => (
                <tr key={ticket.id}>
                  <td>#TK-{ticket.id}</td>
                  <td>
                    <strong>{ticket.subject}</strong>
                    <small className="table-description">
                      {ticket.description}
                    </small>
                  </td>
                  <td>{ticket.category}</td>
                  <td>
                    <span className={`tag ${ticket.priority.toLowerCase()}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td>{ticket.source}</td>
                  <td>
                    <select
                      value={ticket.status}
                      onChange={(e) => handleUpdate(ticket.id, e.target.value)}
                    >
                      <option>Open</option>
                      <option>Pending</option>
                      <option>Resolved</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className="danger-btn"
                      onClick={() => handleDelete(ticket.id)}
                      aria-label="Delete ticket"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!filtered.length && (
          <div className="empty-state">No matching tickets found.</div>
        )}
      </section>
    </>
  );
}
