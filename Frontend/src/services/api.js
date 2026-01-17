import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:2026", // MUST match backend
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("jwt_token");

    // 🚨 DO NOT attach token for login/register
    if (token && !config.url.includes("/auth")) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
