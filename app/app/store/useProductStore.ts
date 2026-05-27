import { create } from "zustand";
import type { ProductCardProps } from "../types/productTypes";

interface Product {
  products: ProductCardProps[];
  addProduct: (product: ProductCardProps) => void;
}

const useAddToCart = create<Product>((set) => ({
  products: [],
  addProduct: (product) =>
    set((state) => ({
      products: [...state.products, product],
    })),
}));

export default useAddToCart;
