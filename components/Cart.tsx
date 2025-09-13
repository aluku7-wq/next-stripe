"use client";

import { incrementQuantity, decrementQuantity } from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useState } from "react";

export default function Cart() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const isOpen = useAppSelector((state) => state.cart.isOpen);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 1),
    0
  );
  const shipping = items.length > 0 ? 10 : 0;
  const total = subtotal + shipping;
  const [loading, setLoading] = useState(false);
  const handleacheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cartItems: items }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Checkout failed.");
      }
      console.log(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex relative w-full justify-end mr-30">
      {isOpen && (
        <div className="w-full max-w-md mx-auto bg-white shadow-xl shadow-purple-200 border-[.5px] border-purple-200  mt-2 rounded-lg p-6 text-gray-500 absolute z-20">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">ORDER</h2>
          </div>

          {/* Cart Items */}
          <div className="flex flex-col gap-4">
            {items.length === 0 ? (
              <p className="text-gray-500 text-center">Your cart is empty.</p>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b border-gray-200 pb-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={50}
                      height={50}
                      className="rounded"
                    />
                    <div>
                      <h4 className="font-medium text-[12px] w-[10rem]">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-400">
                        Delivery 24th July
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[12px]">
                    <button
                      onClick={() => dispatch(decrementQuantity(item.id))}
                      className="px-2 py-1 border rounded hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(incrementQuantity(item.id))}
                      className="px-2 py-1 border rounded hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  <p className="font-medium text-gray-700">
                    ${(item.price * (item.quantity ?? 1)).toFixed(2)}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Summary */}
          {items.length > 0 && (
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="font-medium">${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                className="w-full mt-4 bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-semibold cursor-pointer disabled:opacity-50"
                onClick={handleacheckout}
                disabled={loading}
              >
                {loading ? "Processing..." : "PROCEED TO CHECKOUT"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
