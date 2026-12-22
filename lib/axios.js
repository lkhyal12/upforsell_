import axios from "axios";
import useAuth from "../src/store/authStore";
i;
const api = axios.create({
  baseURL: import.meta.env.VITE_BAKCKEND_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const accessToken = useAuth.getState().accessToken;
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return accessToken;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;
      try {
        const res = await api.post("/auth/refresh");
        const newAccessToken = res.data.accessToken;
        useAuth.setState({ accessToken: newAccessToken });
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (err) {
        useAuth.setState({ user: null, isAdmin: false, accessToken: null });
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  },
);
export default api;
