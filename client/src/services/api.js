import axios from "axios";

// Address of your server (change it only when you deploy the website)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({ baseURL: API_URL });

// The login token is saved in the browser under this name
export const TOKEN_KEY = "vfx_token";

// Sends the login token with every request, if there is one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* ---------- Public: anyone can use these ---------- */

export const fetchProjects = (params = {}) =>
  api.get("/projects", { params }).then((res) => res.data);

export const fetchProject = (slug) =>
  api.get(`/projects/${slug}`).then((res) => res.data);

export const fetchCredits = () => api.get("/credits").then((res) => res.data);

export const sendContactMessage = (data) =>
  api.post("/contact", data).then((res) => res.data);

/* ---------- Admin: need the login ---------- */

export const loginAdmin = (email, password) =>
  api.post("/auth/login", { email, password }).then((res) => res.data);

export const fetchMe = () => api.get("/auth/me").then((res) => res.data);

// Projects
export const createProject = (data) =>
  api.post("/projects", data).then((res) => res.data);

export const updateProject = (id, data) =>
  api.put(`/projects/${id}`, data).then((res) => res.data);

export const deleteProject = (id) =>
  api.delete(`/projects/${id}`).then((res) => res.data);

// Uploads one image and returns its address, like "/uploads/123.jpg"
export const uploadImage = (file) => {
  const body = new FormData();
  body.append("image", file);
  return api.post("/projects/upload", body).then((res) => res.data.url);
};

// Credits
export const createCredit = (data) =>
  api.post("/credits", data).then((res) => res.data);

export const updateCredit = (id, data) =>
  api.put(`/credits/${id}`, data).then((res) => res.data);

export const deleteCredit = (id) =>
  api.delete(`/credits/${id}`).then((res) => res.data);

// Messages
export const fetchMessages = () =>
  api.get("/contact").then((res) => res.data);

export const deleteMessage = (id) =>
  api.delete(`/contact/${id}`).then((res) => res.data);

/* ---------- Helper ---------- */

// Turns an image path from the server into a full web address
export const imageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("/images")) return path;
  return `${API_URL.replace("/api", "")}${path}`;
};

export default api;