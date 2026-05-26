import Cookies from "js-cookie";
import axios from "axios";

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

axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = Cookies.get("auth_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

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
