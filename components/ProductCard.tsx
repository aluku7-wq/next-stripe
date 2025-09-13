"use client";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartSlice";
import Product from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useDispatch();

  return (
    <div className="relative  flex flex-col justify-between items-center gap-2 group overflow-hidden">
      {/* Image + Button Wrapper */}
      <div className="flex h-full bg-gray-100 w-full justify-center items-center min-h-[20rem] flex-col relative overflow-hidden">
        {/* Image with zoom effect */}
        <img
          src={product.image}
          alt={product.title}
          className="h-fit w-[40%] transform transition-transform duration-800 ease-out group-hover:scale-120"
        />

        {/* Add to Cart button (animated in/out) */}
        <button
          onClick={() => dispatch(addToCart({ ...product, quantity: 1 }))}
          className="absolute bottom-4 opacity-0 translate-y-5 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-800 ease-out bg-purple-600 text-white py-3 rounded-full cursor-pointer w-[7rem] text-[12px]"
        >
          Add to Cart
        </button>
      </div>

      {/* Product Details */}
      <div className="flex flex-col gap-2 w-full h-[10rem] p-2">
        <h3 className="mt-2 text-sm text-gray-400">{product.title}</h3>
        <p className="text-gray-500">${product.price}</p>
      </div>
    </div>
  );
}
