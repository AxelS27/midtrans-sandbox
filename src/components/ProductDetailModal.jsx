import { X, Plus } from "lucide-react";
import { formatCurrency } from "../utils/format.js";

export default function ProductDetailModal({ product, onClose, onAdd }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4 backdrop-blur-sm">
      <div className="grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-lg bg-white shadow-soft md:grid-cols-[1.1fr_0.9fr]">
        <img src={product.image} alt={product.name} className="h-full min-h-72 w-full object-cover" />
        <div className="flex flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                Product detail
              </p>
              <h2 className="mt-2 font-display text-3xl text-ink">{product.name}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink"
              aria-label="Close product detail"
              title="Close"
            >
              <X size={18} />
            </button>
          </div>

          <p className="mt-4 text-lg font-bold text-ink">{formatCurrency(product.price)}</p>
          <p className="mt-5 leading-7 text-muted">{product.description}</p>

          <button
            type="button"
            onClick={() => onAdd(product)}
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-accent"
          >
            <Plus size={18} />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
