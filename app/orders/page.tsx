"use client";

import { useEffect, useState } from "react";

type Product = {
  productId: string;
  title: string;
  quantity: number;
  price: string;
  amount: string;
};

type Order = {
  _id: string;
  orderNumber: string;
  amount: number;
  status: "pending" | "paid";
  products: Product[];
  createdAt: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/orders");
        const data = await res.json();
        setOrders(data);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p className="p-4">Loading orders...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Orders</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="flex flex-col md:flex-row justify-between border rounded-lg shadow-md p-4 gap-4"
            >
              {/* Left section: Order info */}
              <div className="flex flex-col gap-2 flex-1">
                <div className="flex justify-between md:justify-start md:gap-6">
                  <span className="font-mono text-sm text-gray-600">
                    #{order.orderNumber}
                  </span>
                  <span
                    className={`font-semibold ${
                      order.status === "paid"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <div>
                  <p className="text-lg font-bold">
                    ${order.amount.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Right section: Products */}
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="font-semibold">Products:</h3>
                <ul className="list-disc pl-5 text-sm">
                  {order.products.map((p, idx) => (
                    <li key={idx}>
                      {p.title}{" "}
                      <span className="text-gray-600">(x{p.quantity})</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
