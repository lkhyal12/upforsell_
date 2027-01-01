import { create } from "zustand";

const useCart = create((set) => ({
  cart: { cartItems: [112] },
  total: 0,
  loading: false,
  removeFromCart: async (id) => {},
  updateQuantity: async (id) => {},
}));

export default useCart;
