import { BASE_URL } from "../utils/constants";
import type { Product } from "../types/productTypes";
export const fetchStore = async (): Promise<Product[]> => {
  const res = await fetch(`${BASE_URL}/products`);

  if (!res.ok) throw new Error(`HTTP error status ${res.status}`);
  return res.json();
};
