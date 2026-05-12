import { useEffect, useMemo, useState } from "react";
import CartDrawer from "./components/CartDrawer.jsx";
import Navbar from "./components/Navbar.jsx";
import ProductCard from "./components/ProductCard.jsx";
import ProductDetailModal from "./components/ProductDetailModal.jsx";
import ToastNotification from "./components/ToastNotification.jsx";
import { fetchOrder, fetchProducts } from "./api.js";
import { useCart } from "./state/CartContext.jsx";
import { formatCurrency, statusLabel } from "./utils/format.js";

export default function App() {
  const { addItem } = useCart();
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [payment, setPayment] = useState(null);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const orderIdFromPath = useMemo(() => {
    const match = window.location.pathname.match(/^\/orders\/([^/]+)$/);
    return match?.[1] || "";
  }, []);

  useEffect(() => {
    async function load() {
      try {
        const productData = await fetchProducts();
        setProducts(productData);

        if (orderIdFromPath) {
          const orderData = await fetchOrder(orderIdFromPath);
          setOrder(orderData);
        }
      } catch (loadError) {
        setError(loadError.response?.data?.message || loadError.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [orderIdFromPath]);

  function handleAdd(product) {
    addItem(product);
    setCartOpen(true);
  }

  if (orderIdFromPath) {
    return (
      <main className="min-h-screen bg-paper text-ink">
        <Navbar onOpenCart={() => setCartOpen(true)} />
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <a href="/" className="text-sm font-bold text-accent hover:text-accent-dark">
            Back to catalog
          </a>
          <div className="mt-6 rounded-lg border border-line bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Order status</p>
            {loading ? (
              <p className="mt-4 text-muted">Loading order...</p>
            ) : error ? (
              <p className="mt-4 rounded-md bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>
            ) : (
              <>
                <h1 className="mt-3 font-display text-4xl text-ink">{statusLabel(order.status)}</h1>
                <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-sm text-muted">Order ID</dt>
                    <dd className="mt-1 font-bold text-ink">{order.id}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">Total</dt>
                    <dd className="mt-1 font-bold text-ink">{formatCurrency(order.total)}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">Status</dt>
                    <dd className="mt-1 font-bold capitalize text-ink">{order.status}</dd>
                  </div>
                </dl>
              </>
            )}
          </div>
        </section>
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onPaymentResult={setPayment} />
        <ToastNotification payment={payment} onClose={() => setPayment(null)} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar onOpenCart={() => setCartOpen(true)} />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">Testing catalog</p>
            <h2 className="mt-2 max-w-2xl font-display text-4xl text-ink sm:text-5xl">
              Simple products for clean payment testing.
            </h2>
          </div>
          <p className="max-w-sm leading-7 text-muted">
            A small storefront for validating cart, Snap checkout, and order notification flow.
          </p>
        </div>

        {error && <p className="mb-6 rounded-md bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
        {loading ? (
          <p className="py-12 text-muted">Loading products...</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onView={() => setSelectedProduct(product)}
                onAdd={() => handleAdd(product)}
              />
            ))}
          </div>
        )}
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={handleAdd}
      />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onPaymentResult={(result) => {
          setPayment(result);
          setCartOpen(false);
        }}
      />
      <ToastNotification payment={payment} onClose={() => setPayment(null)} />
    </main>
  );
}
