import axios from "axios";
import { API_BASE_URL } from "./config.js";

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach the stored JWT (if any) to every outgoing request.
axiosClient.interceptors.request.use((config) => {
  const token =
    localStorage.getItem("pgfinder_token") || sessionStorage.getItem("pgfinder_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize error messages so components can just read err.message.
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
