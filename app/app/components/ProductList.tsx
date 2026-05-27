"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchStore } from "../apis/apiStore";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ["products"],
    queryFn: fetchStore,
  });

  if (isLoading) return <p>is Loading</p>;
  if (isError) return <p>{error.message}</p>;
  console.log(data);
  return (
    <div className="mx-auto w-[90%] grid grid-cols-5 gap-y-10">
      {data?.map((item, key) => {
        return (
          <ProductCard
            key={key}
            id={item.id}
            category={item.category}
            price={item.price}
            image={item.image}
            rate={item.rating.rate}
            title={item.title}
          />
        );
      })}
    </div>
  );
}
