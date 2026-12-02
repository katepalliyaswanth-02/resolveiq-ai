import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ||
    "http://localhost:8000/api",
  timeout: 150000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getHealth = () => api.get("/health");

export const getAnalytics = () => api.get("/analytics");

export const sendMessage = (data) =>
  api.post("/chat", data);

export const getConversations = (sessionId) =>
  api.get(`/conversations/${sessionId}`);

export const getTickets = () => api.get("/tickets");

export const createTicket = (data) =>
  api.post("/tickets", data);

export const updateTicket = (id, data) =>
  api.patch(`/tickets/${id}`, data);

export const deleteTicket = (id) =>
  api.delete(`/tickets/${id}`);

export const getCustomers = () =>
  api.get("/customers");

export const createCustomer = (data) =>
  api.post("/customers", data);

export const getKnowledge = () =>
  api.get("/knowledge");

export const createKnowledge = (data) =>
  api.post("/knowledge", data);

export const updateKnowledge = (id, data) =>
  api.put(`/knowledge/${id}`, data);

export const deleteKnowledge = (id) =>
  api.delete(`/knowledge/${id}`);

export default api;

