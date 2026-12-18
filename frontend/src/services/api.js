
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://campus-notes-hub-backend.onrender.com/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("campusNotesHubToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fileBaseUrl =
  import.meta.env.VITE_FILE_BASE_URL || "https://campus-notes-hub-backend.onrender.com";

export default api;
