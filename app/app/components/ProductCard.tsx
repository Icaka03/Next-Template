import Image from "next/image";
import useAddToCart from "../store/useProductStore";
import type { ProductCardProps } from "../types/productTypes";

export default function ProductCard({
  id,
  category,
  price,
  image,
  rate,
  title,
}: ProductCardProps) {
  const addProduct = useAddToCart((state) => state.addProduct);
  const products = useAddToCart((state) => state.products);
  console.log(products);
  return (
    <div className="flex flex-col bg-white rounded-2xl shadow-md p-4 w-64 gap-3">
      <Image
        src={image}
        alt={category}
        className="w-full h-48 object-contain rounded-xl"
        width={0}
        height={0}
        sizes="100vw"
      />

      <div className="flex flex-col gap-1">
        <span className="text-xs text-gray-400 uppercase tracking-wide">
          {category}
        </span>

        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-gray-800">
            ${price.toFixed(2)}
          </span>
          <span className="text-sm text-yellow-500 font-medium">
            ★ {rate.toFixed(1)}
          </span>
        </div>
      </div>
      <button
        className="text-black hover:cursor-pointer"
        onClick={() => addProduct({ id, title, price, image, category, rate })}
      >
        Add Product
      </button>
    </div>
  );
}
