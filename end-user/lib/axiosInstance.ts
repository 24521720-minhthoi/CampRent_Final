import Cookies from "js-cookie";
import axios from "axios";

// Khi chạy trong Docker, Next.js server-side không thể dùng localhost:8000
// phải dùng hostname nội bộ của Docker (tên service trong docker-compose)
const getBaseURL = () => {
  if (typeof window === "undefined") {
    return process.env.NEXT_INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "";
  }
  return process.env.NEXT_PUBLIC_API_URL ?? "";
};

const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  headers: {
    "X-Requested-With": "XMLHttpRequest",
  },
  withCredentials: true,
});

// Request interceptor: thêm Bearer token + rewrite localhost URL server-side
axiosInstance.interceptors.request.use(
  (config) => {
    // Thêm auth token
    if (typeof window !== "undefined") {
      const token = Cookies.get("auth_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    // Server-side: rewrite http://localhost:8000/api → http://backend/api
    if (typeof window === "undefined" && config.url) {
      const publicUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";
      const internalUrl = process.env.NEXT_INTERNAL_API_URL ?? publicUrl;
      if (config.url.startsWith(publicUrl)) {
        config.url = config.url.replace(publicUrl, internalUrl);
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: xử lý lỗi 401
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
