const configuredBaseUrl = import.meta.env.VITE_API_URLL?.trim();

export const API_BASE_URL = (configuredBaseUrl || "/api").replace(/\/+$/, "");

export const getApiUrl = (path) =>
  `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
