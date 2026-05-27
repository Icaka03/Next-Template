import { create } from "zustand";
import type { ProductCardProps } from "../types/productTypes";

interface Product {
  products: ProductCardProps[];
  addProduct: (product: ProductCardProps) => void;
  removeProduct: (id: number) => void;
  clearCart: () => void;
  quantity: number;
}

const useAddToCart = create<Product>((set) => ({
  products: [],
  quantity: 0,
  addProduct: (product) =>
    set((state) => {
      const exists = state.products.find((p) => p.id === product.id);

      if (exists) {
        return {
          products: state.products.map((p) =>
            p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p,
          ),
        };
      }

      return {
        products: [...state.products, { ...product, quantity: 1 }],
      };
    }),
  removeProduct: (id) =>
    set((state) => ({
      products: state.products.filter((product) => product.id !== id),
    })),
  clearCart: () => set({ products: [] }),
}));

export default useAddToCart;
