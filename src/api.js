import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
  timeout: 15000
});

export async function fetchProducts() {
  const { data } = await api.get("/api/products");
  return data.products;
}

export async function createCheckout(items) {
  const { data } = await api.post("/api/checkout", { items });
  return data;
}

export async function fetchOrder(orderId) {
  const { data } = await api.get(`/api/orders/${orderId}`);
  return data.order;
}
