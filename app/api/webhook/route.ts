import { stripe } from "@/lib/stripe";
import { connectDB } from "@/lib/db";
import { Order } from "@/models/Order";
import type Stripe from "stripe";
import { NextResponse } from "next/server";

export const config = {
  api: { bodyParser: false },
};

export async function POST(req: Request) {
  const rawBody = await req.text();
  const sig = req.headers.get("stripe-signature") as string;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new NextResponse(`Webhook Error: ${message}`, { status: 400 });
  }

  await connectDB();

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderNumber = session.metadata?.orderNumber;

    if (orderNumber) {
      const order = await Order.findOne({ orderNumber });
      if (order) {
        order.status = "paid";
        order.amount = session.amount_total
          ? session.amount_total / 100
          : order.amount;
        await order.save();
        console.log(`✅ Order ${orderNumber} marked as paid`);
      } else {
        console.warn(`⚠️ No order found for orderNumber: ${orderNumber}`);
      }
    }
  }

  return NextResponse.json({ received: true });
}
