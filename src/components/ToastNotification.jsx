import { CheckCircle2, Clock, XCircle, X } from "lucide-react";
import { statusLabel } from "../utils/format.js";

const icons = {
  success: CheckCircle2,
  settlement: CheckCircle2,
  capture: CheckCircle2,
  pending: Clock,
  failure: XCircle,
  deny: XCircle,
  cancel: XCircle,
  expire: XCircle
};

export default function ToastNotification({ payment, onClose }) {
  if (!payment) return null;

  const Icon = icons[payment.status] || Clock;
  const isSuccess = ["success", "settlement", "capture"].includes(payment.status);
  const isFailed = ["failure", "deny", "cancel", "expire"].includes(payment.status);
  const color = isSuccess ? "text-accent" : isFailed ? "text-red-600" : "text-amber-600";

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-lg border border-line bg-white p-4 shadow-soft">
      <div className="flex gap-3">
        <Icon className={`mt-0.5 shrink-0 ${color}`} size={22} />
        <div className="min-w-0 flex-1">
          <p className="font-bold text-ink">{statusLabel(payment.status)}</p>
          <p className="mt-1 truncate text-sm text-muted">Order ID: {payment.orderId}</p>
          <a className="mt-2 inline-block text-sm font-bold text-accent hover:text-accent-dark" href={`/orders/${payment.orderId}`}>
            View order status
          </a>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-muted transition hover:text-ink"
          aria-label="Close notification"
          title="Close"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
