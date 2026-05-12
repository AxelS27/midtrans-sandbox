import { Eye, Plus } from "lucide-react";
import { formatCurrency } from "../utils/format.js";

export default function ProductCard({ product, onView, onAdd }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-line bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <button type="button" onClick={onView} className="block w-full overflow-hidden bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </button>
      <div className="space-y-4 p-4">
        <div>
          <h2 className="text-base font-bold text-ink">{product.name}</h2>
          <p className="mt-1 text-sm text-muted">{formatCurrency(product.price)}</p>
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-2">
          <button
            type="button"
            onClick={onView}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-bold text-ink transition hover:border-ink"
          >
            <Eye size={16} />
            Detail
          </button>
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-ink text-white transition hover:bg-accent"
            aria-label={`Add ${product.name} to cart`}
            title="Add to cart"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
