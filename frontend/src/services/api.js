
import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://127.0.0.1:8000/api",

  timeout: 150000,

  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("resolveiq_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle expired or invalid authentication
api.interceptors.response.use(
  (response) => response,

  (error) => {
    const isLoginRequest =
      error.config?.url === "/auth/login";

    if (
      error.response?.status === 401 &&
      !isLoginRequest
    ) {
      sessionStorage.removeItem("resolveiq_token");

      window.dispatchEvent(
        new Event("resolveiq:unauthorized")
      );
    }

    return Promise.reject(error);
  }
);

// Authentication
export const loginUser = (data) =>
  api.post("/auth/login", data);

export const getCurrentUser = () =>
  api.get("/auth/me");

// Health
export const getHealth = () =>
  api.get("/health");

// Analytics
export const getAnalytics = () =>
  api.get("/analytics");

// AI Assistant
export const sendMessage = (data) =>
  api.post("/chat", data);

export const getConversations = (sessionId) =>
  api.get(`/conversations/${sessionId}`);

// Tickets
export const getTickets = () =>
  api.get("/tickets");

export const createTicket = (data) =>
  api.post("/tickets", data);

export const updateTicket = (id, data) =>
  api.patch(`/tickets/${id}`, data);

export const deleteTicket = (id) =>
  api.delete(`/tickets/${id}`);

// Customers
export const getCustomers = () =>
  api.get("/customers");

export const createCustomer = (data) =>
  api.post("/customers", data);

// Knowledge Base
export const getKnowledge = () =>
  api.get("/knowledge");

export const createKnowledge = (data) =>
  api.post("/knowledge", data);

export const updateKnowledge = (id, data) =>
  api.put(`/knowledge/${id}`, data);

export const deleteKnowledge = (id) =>
  api.delete(`/knowledge/${id}`);

export default api;
