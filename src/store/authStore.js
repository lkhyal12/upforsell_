import { create } from "zustand";
import api from "../lib/axios";
import { getErrorMsg } from "../lib/utils";
const useAuth = create((set) => ({
  user: null,
  accessToken: null,
  error: null,
  loading: false,
  isAdmin: false,
  login: async ({ email, password }) => {
    try {
      const response = await api.post("/login", {
        email,
        password,
      });
      const { user, accessToken } = response.data;
      set({ user, accessToken, isAdmin: user.role === "admin" });
      return { success: true };
    } catch (err) {
      const errorMsg = getErrorMsg(err);
      console.log(errorMsg);
      set({ error: errorMsg });
      set({ user: null, accessToken: null, isAdmin: false });
      return { success: false };
    }
  },
  // sign up function
  signUp: async ({ name, email, password }) => {
    set({ loading: true });
    try {
      const response = await api.post("/sign-up", { name, email, password });
      const { user, accessToken } = response.data;
      set({ user, accessToken, isAdmin: user.role === "admin" });
      return { success: true };
    } catch (err) {
      const errorMsg = getErrorMsg(err);
      console.log(errorMsg);
      set({ error: errorMsg });
      return { success: false };
    } finally {
      set({ loading: false });
    }
  },

  // logout function
  logout: async () => {
    try {
      await api.post("/logout");
      set({ user: null, accessToken: null, isAdmin: false });
      return { success: true };
    } catch (err) {
      const errorMsg = getErrorMsg(err);
      console.log(errorMsg);
      return { success: false };
    }
  },
}));

export default useAuth;
