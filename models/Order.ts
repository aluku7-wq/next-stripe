import mongoose, { Schema, models } from "mongoose";

const OrderSchema = new Schema(
  {
    products: [
      {
        productId: String,
        quantity: Number,
        title: String,
        price: String,
        amount: String,
      },
    ],
    amount: Number,
    orderNumber: String,
    status: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const Order = models.Order || mongoose.model("Order", OrderSchema);
