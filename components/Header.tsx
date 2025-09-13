"use client";

import { toggleCart } from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  AiOutlineSearch,
  AiOutlineShoppingCart,
  AiOutlineHeart,
} from "react-icons/ai";

export default function Header() {
  const cat = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();

  return (
    <header className="w-full border-b border-gray-200 bg-white text-gray-500 text-[12px] font-bold">
      <div className="flex justify-center bg-gray-600 ">
        <div className="flex max-w-7xl p-2 text-white font-light  w-full px-6">
          <p>Free shipping for goods above $200</p>
        </div>
      </div>{" "}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left: Logo */}
        <div className="flex text-xl font-bold">
          <span className="font-extrabold">CASCADIA</span>{" "}
          <span className="font-normal">STORE</span>
          <nav className="flex items-center gap-6 text-[12px] ml-[5rem]">
            <p className="hover:text-purple-600">Home</p>
            <p className="text-purple-600 font-medium">Shop</p>
            <div className="relative">
              <p className="hover:text-purple-600">Features</p>
              <span className="absolute -top-3 -right-6 bg-pink-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                HOT
              </span>
            </div>
            <p className="hover:text-purple-600">Blog</p>
            <p className="hover:text-purple-600">About</p>
            <p className="hover:text-purple-600">Contact</p>
          </nav>
        </div>

        {/* Middle: Navigation */}

        {/* Right: Icons */}
        <div className="flex items-center gap-6">
          {/* Search */}
          <button className="relative">
            <AiOutlineSearch size={22} className="text-gray-600" />
          </button>

          {/* Cart */}
          <button
            className="relative cursor-pointer"
            onClick={() => dispatch(toggleCart())}
          >
            <AiOutlineShoppingCart size={22} className="text-gray-600" />

            <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cat.length}
            </span>
          </button>

          {/* Wishlist */}
          <button className="relative">
            <AiOutlineHeart size={22} className="text-gray-600" />

            <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
