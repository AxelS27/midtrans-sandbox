import { Minus, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { createCheckout } from "../api.js";
import { loadSnapScript } from "../lib/snap.js";
import { useCart } from "../state/CartContext.jsx";
import { formatCurrency } from "../utils/format.js";

export default function CartDrawer({ open, onClose, onPaymentResult }) {
  const { items, totals, addItem, decreaseItem, removeItem, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout() {
    setError("");
    setLoading(true);

    try {
      const payload = items.map((item) => ({ id: item.id, quantity: item.quantity }));
      const checkout = await createCheckout(payload);
      const snap = await loadSnapScript();

      snap.pay(checkout.snapToken, {
        onSuccess: (result) => {
          clearCart();
          onPaymentResult({ status: "success", orderId: checkout.order.id, result });
        },
        onPending: (result) => {
          onPaymentResult({ status: "pending", orderId: checkout.order.id, result });
        },
        onError: (result) => {
          onPaymentResult({ status: "failure", orderId: checkout.order.id, result });
        },
        onClose: () => {
          onPaymentResult({ status: "pending", orderId: checkout.order.id });
        }
      });
    } catch (checkoutError) {
      setError(checkoutError.response?.data?.message || checkoutError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`}>
      <div
        className={`absolute inset-0 bg-ink/30 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-soft transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Cart</p>
            <h2 className="font-display text-2xl text-ink">Shopping Bag</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink"
            aria-label="Close cart"
            title="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="font-bold text-ink">Your cart is empty</p>
                <p className="mt-2 text-sm text-muted">Add a product to start testing checkout.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-[72px_1fr] gap-4 border-b border-line pb-4">
                  <img src={item.image} alt={item.name} className="h-[72px] w-[72px] rounded-md object-cover" />
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-ink">{item.name}</p>
                        <p className="mt-1 text-sm text-muted">{formatCurrency(item.price)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-muted transition hover:text-ink"
                        aria-label={`Remove ${item.name}`}
                        title="Remove"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <div className="mt-3 inline-flex items-center rounded-full border border-line">
                      <button
                        type="button"
                        onClick={() => decreaseItem(item.id)}
                        className="grid h-8 w-8 place-items-center text-ink"
                        aria-label={`Decrease ${item.name}`}
                        title="Decrease"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="min-w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => addItem(item)}
                        className="grid h-8 w-8 place-items-center text-ink"
                        aria-label={`Increase ${item.name}`}
                        title="Increase"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-line p-5">
          {error && <p className="mb-3 rounded-md bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
          <div className="mb-4 flex items-center justify-between text-base">
            <span className="text-muted">Total</span>
            <strong className="text-xl text-ink">{formatCurrency(totals.total)}</strong>
          </div>
          <button
            type="button"
            disabled={items.length === 0 || loading}
            onClick={handleCheckout}
            className="w-full rounded-md bg-accent px-5 py-3 text-sm font-bold text-white transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:bg-stone-300"
          >
            {loading ? "Creating transaction..." : "Checkout with Midtrans"}
          </button>
        </div>
      </aside>
    </div>
  );
}
