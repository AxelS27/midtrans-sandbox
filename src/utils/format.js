export function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

export function statusLabel(status) {
  const labels = {
    success: "Payment success",
    settlement: "Payment success",
    capture: "Payment success",
    pending: "Waiting for payment",
    deny: "Payment failed",
    cancel: "Payment canceled",
    expire: "Payment expired",
    failure: "Payment failed"
  };

  return labels[status] || "Order created";
}
