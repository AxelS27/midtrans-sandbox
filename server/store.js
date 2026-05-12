export const orders = new Map();

export function serializeOrder(order) {
  return {
    id: order.id,
    items: order.items,
    total: order.total,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    payment: order.payment
  };
}
