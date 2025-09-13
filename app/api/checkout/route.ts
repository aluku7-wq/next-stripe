import { connectDB } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { Order } from "@/models/Order";
import Product from "@/types/product";
import { NextResponse } from "next/server";

function generateOrderNumber() {
  return "ORD-" + Date.now() + "-" + Math.floor(Math.random() * 10000);
}

export async function POST(req: Request) {
  try {
    const { cartItems } = await req.json();
    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json(
        { error: "No cart items provided." },
        { status: 400 }
      );
    }

    await connectDB();
    const shippingFee = 10;
    const totalAmount = cartItems.reduce(
      (sum: number, it: Product) => sum + it.price * (it.quantity ?? 1),
      0
    );
    // Generate unique order number
    const orderNumber = generateOrderNumber();
    // Save order in DB with pending status
    await Order.create({
      products: cartItems.map((item: Product) => ({
        productId: item.id?.toString() || "",
        quantity: item.quantity,
        title: item.title,
        price: item.price.toString(),
        amount: (item.price * (item.quantity ?? 1)).toString(),
      })),
      amount: totalAmount,
      orderNumber,
      status: "pending",
    });

    // Create Stripe checkout session with orderNumber in metadata
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        ...cartItems.map((item: Product) => ({
          price_data: {
            currency: "usd",
            product_data: { name: item.title },
            unit_amount: item.price * 100,
          },
          quantity: item.quantity,
        })),
        {
          // Add shipping as a separate line item
          price_data: {
            currency: "usd",
            product_data: { name: "Shipping Fee" },
            unit_amount: shippingFee * 100,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: process.env.STRIPE_SUCCESS_URL!,
      cancel_url: process.env.STRIPE_CANCEL_URL!,
      metadata: {
        orderNumber,
      },
    });
    return NextResponse.json({ url: session.url });
    console.log(cartItems);
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
