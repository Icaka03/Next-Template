import { create } from "zustand";

interface CartOpen {
  isOpen: boolean;
  cartOpen: () => void;
}

const useCartOpen = create<CartOpen>((set) => ({
  isOpen: false,
  cartOpen: () => set((state) => ({ isOpen: !state.isOpen })),
}));

export default useCartOpen;
