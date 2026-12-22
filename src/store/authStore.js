import { create } from "zustand";

const useAuth = create((get) => ({
  user: null,
  accessToken: null,
  error: null,
  loading: false,
isAdmin:false,
  login: async () => {
    
  },
}));

export default useAuth;
