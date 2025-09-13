"use client";

import ProductCard from "@/components/ProductCard";
import { useGetProductsQuery } from "@/store/productApiSlice";
import Product from "@/types/product";

export default function Home() {
  const { data, refetch, isFetching, error } = useGetProductsQuery({});
  const products: Product[] = data;

  return (
    <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 w-full  max-w-[80rem]">
      {data &&
        products.map((p: Product) => <ProductCard key={p.id} product={p} />)}
    </main>
  );
}
