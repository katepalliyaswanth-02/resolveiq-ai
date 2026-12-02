import { useEffect, useState } from "react";
import { Users, Plus, Mail } from "lucide-react";
import toast from "react-hot-toast";

import { getCustomers, createCustomer } from "../services/api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [showForm, setShowForm] = useState(false);

  async function loadCustomers() {
    try {
      const { data } = await getCustomers();
      setCustomers(data);
    } catch {
      toast.error("Unable to load customers.");
    }
  }

  useEffect(() => { loadCustomers(); }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await createCustomer(form);
      toast.success("Customer added.");
      setForm({ name: "", email: "" });
      setShowForm(false);
      loadCustomers();
    } catch {
      toast.error("Unable to add customer. Check the email.");
    }
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Customers</h1>
          <p>Manage your business customer directory.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} /> Add Customer
        </button>
      </div>

      {showForm && (
        <form className="panel form-grid" onSubmit={handleSubmit}>
          <h3>New Customer</h3>

          <input
            placeholder="Full name"
            value={form.name}
            required
            maxLength={100}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email address"
            value={form.email}
            required
            maxLength={150}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <button className="primary-btn">Save Customer</button>
        </form>
      )}

      <div className="customer-grid">
        {customers.map((customer) => (
          <article className="panel customer-card" key={customer.id}>
            <div className="customer-avatar">
              {customer.name.slice(0, 2).toUpperCase()}
            </div>
            <h3>{customer.name}</h3>
            <p><Mail size={16} /> {customer.email}</p>
            <small>Customer #{customer.id}</small>
          </article>
        ))}
      </div>

      {!customers.length && (
        <div className="panel empty-state">
          <Users size={36} />
          <h3>No customers yet</h3>
          <p>Add your first business customer.</p>
        </div>
      )}
    </>
  );
}