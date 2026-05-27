interface ProductCardProps {
  id: number;
  category: string;
  price: number;
  image: string;
  rate: number;
}

export default function ProductCard({
  id,
  category,
  price,
  image,
  rate,
}: ProductCardProps) {
  return (
    <div className="flex flex-col bg-white rounded-2xl shadow-md p-4 w-64 gap-3">
      <img
        src={image}
        alt={category}
        className="w-full h-48 object-contain rounded-xl"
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
    </div>
  );
}
