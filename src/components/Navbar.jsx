import { ShoppingBag } from "lucide-react";
import { useCart } from "../state/CartContext.jsx";

export default function Navbar({ onOpenCart }) {
  const { totals } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">
            Sandbox Store
          </p>
          <h1 className="font-display text-2xl text-ink">Midtrans Goods</h1>
        </div>

        <button
          type="button"
          onClick={onOpenCart}
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:border-ink"
          aria-label="Open cart"
          title="Open cart"
        >
          <ShoppingBag size={20} />
          {totals.count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-white">
              {totals.count}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
