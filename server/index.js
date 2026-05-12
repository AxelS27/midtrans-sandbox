import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { nanoid } from "nanoid";
import { createCoreApiClient, createSnapClient, mapMidtransStatus } from "./midtrans.js";
import { products } from "./products.js";
import { orders, serializeOrder } from "./store.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const snap = createSnapClient();
const coreApi = createCoreApiClient();

app.use(cors({ origin: process.env.APP_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/products", (_req, res) => {
  res.json({ products });
});

app.get("/api/orders/:orderId", (req, res) => {
  const order = orders.get(req.params.orderId);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  return res.json({ order: serializeOrder(order) });
});

app.post("/api/checkout", async (req, res) => {
  try {
    if (!process.env.MIDTRANS_SERVER_KEY || !process.env.MIDTRANS_CLIENT_KEY) {
      return res.status(500).json({ message: "Midtrans keys are not configured" });
    }

    const requestedItems = Array.isArray(req.body.items) ? req.body.items : [];

    if (requestedItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const items = requestedItems.map((requestedItem) => {
      const product = products.find((candidate) => candidate.id === requestedItem.id);
      const quantity = Number(requestedItem.quantity);

      if (!product || !Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Invalid cart item");
      }

      return {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image
      };
    });

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderId = `order-${nanoid(10)}`;
    const now = new Date().toISOString();

    const order = {
      id: orderId,
      items,
      total,
      status: "created",
      createdAt: now,
      updatedAt: now,
      payment: null
    };

    orders.set(orderId, order);

    const transaction = await snap.createTransaction({
      transaction_details: {
        order_id: orderId,
        gross_amount: total
      },
      item_details: items.map((item) => ({
        id: item.id,
        price: item.price,
        quantity: item.quantity,
        name: item.name
      })),
      customer_details: {
        first_name: "Sandbox",
        last_name: "Customer",
        email: "customer@example.com",
        phone: "081234567890"
      },
      callbacks: {
        finish: `${process.env.APP_URL || "http://localhost:5173"}/orders/${orderId}`
      }
    });

    order.status = "pending";
    order.payment = {
      token: transaction.token,
      redirectUrl: transaction.redirect_url
    };
    order.updatedAt = new Date().toISOString();
    orders.set(orderId, order);

    return res.status(201).json({
      snapToken: transaction.token,
      redirectUrl: transaction.redirect_url,
      order: serializeOrder(order)
    });
  } catch (error) {
    return res.status(400).json({ message: error.message || "Checkout failed" });
  }
});

app.post("/api/payments/notification", async (req, res) => {
  try {
    const notification = await coreApi.transaction.notification(req.body);
    const orderId = notification.order_id;
    const order = orders.get(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = mapMidtransStatus(notification.transaction_status, notification.fraud_status);
    order.payment = {
      ...order.payment,
      transactionId: notification.transaction_id,
      transactionStatus: notification.transaction_status,
      fraudStatus: notification.fraud_status,
      paymentType: notification.payment_type,
      raw: notification
    };
    order.updatedAt = new Date().toISOString();
    orders.set(orderId, order);

    return res.json({ ok: true, order: serializeOrder(order) });
  } catch (error) {
    return res.status(400).json({ message: error.message || "Notification failed" });
  }
});

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
});
