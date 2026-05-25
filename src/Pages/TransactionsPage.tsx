import { useEffect, useState } from "react";
import {
  ShoppingBag, ChevronDown, ChevronUp, Clock, CheckCircle,
  Truck, XCircle, AlertCircle, CreditCard, Banknote, Smartphone, Building2,
} from "lucide-react";
import Header from "../components/Header";
import { ordersApi, type ApiOrder } from "../api/orders";

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  placed:          { label: "Order Placed",     color: "text-blue-600",    bg: "bg-blue-50",    icon: <ShoppingBag size={14} /> },
  confirmed:       { label: "Confirmed",         color: "text-[#2d7a2d]",  bg: "bg-[#e8f5e9]", icon: <CheckCircle size={14} /> },
  out_for_delivery:{ label: "Out for Delivery",  color: "text-amber-600",  bg: "bg-amber-50",  icon: <Truck size={14} /> },
  delivered:       { label: "Delivered",         color: "text-[#2d7a2d]",  bg: "bg-[#e8f5e9]", icon: <CheckCircle size={14} /> },
  cancelled:       { label: "Cancelled",         color: "text-red-500",    bg: "bg-red-50",    icon: <XCircle size={14} /> },
};

const PAYMENT_CONFIG: Record<string, { label: string; icon: React.ReactNode }> = {
  upi:     { label: "UPI",        icon: <Smartphone size={14} /> },
  card:    { label: "Card",       icon: <CreditCard size={14} /> },
  cod:     { label: "Cash",       icon: <Banknote size={14} /> },
  netbanking: { label: "Net Banking", icon: <Building2 size={14} /> },
};

const PAYMENT_STATUS: Record<string, { color: string; label: string }> = {
  completed: { color: "text-[#2d7a2d]", label: "Paid" },
  pending:   { color: "text-amber-600", label: "Pending" },
  failed:    { color: "text-red-500",   label: "Failed" },
  refunded:  { color: "text-blue-600",  label: "Refunded" },
};

const FILTERS = ["All", "Delivered", "Active", "Cancelled"];

function TransactionCard({ order }: { order: ApiOrder }) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.placed;
  const paymentInfo = PAYMENT_CONFIG[order.payment_method] || { label: order.payment_method, icon: <CreditCard size={14} /> };
  const paymentStatus = PAYMENT_STATUS[order.payment_status] || PAYMENT_STATUS.pending;

  const formattedDate = new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const formattedTime = new Date(order.created_at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  const displayItems = order.items.map((i) => ({
    name: i.product?.name || "Item",
    qty: i.quantity,
    price: i.unit_price,
  }));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-200">
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs text-gray-400 font-mono">{order.order_number}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <Clock size={11} className="text-gray-300" />
              <span className="text-xs text-gray-400">{formattedDate} · {formattedTime}</span>
            </div>
          </div>
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.color}`}>
            {status.icon} {status.label}
          </div>
        </div>

        <div className="mb-3">
          <p className="text-sm font-medium text-gray-700 truncate">{displayItems.map((i) => i.name).join(", ")}</p>
          <p className="text-xs text-gray-400 mt-0.5">{displayItems.length} item{displayItems.length !== 1 ? "s" : ""}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-1 text-xs font-medium ${paymentStatus.color}`}>
              <AlertCircle size={11} /> {paymentStatus.label}
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              {paymentInfo.icon} {paymentInfo.label}
            </div>
          </div>
          <span className="text-base font-bold text-gray-800">₹{order.total_amount.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-2 border-t border-gray-50 flex items-center justify-center gap-1 text-xs text-[#2d7a2d] font-medium hover:bg-[#f9fdf9] transition-colors"
      >
        {expanded ? "Hide Details" : "View Details"}
        {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
      </button>

      {expanded && (
        <div className="border-t border-gray-50 px-4 py-4 bg-[#fafffe] space-y-4">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Order Items</p>
            <div className="space-y-1.5">
              {displayItems.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">{item.name} <span className="text-gray-400">× {item.qty}</span></span>
                  <span className="font-medium text-gray-700">₹{(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-3 space-y-1.5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Bill Summary</p>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Item Total</span><span>₹{order.item_total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Delivery Charges</span>
              <span>{order.delivery_charges === 0 ? <span className="text-[#2d7a2d]">FREE</span> : `₹${order.delivery_charges.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Packaging Charges</span><span>₹{order.packaging_charges.toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-sm text-[#2d7a2d]">
                <span>Discount</span><span>- ₹{order.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold text-gray-800 border-t border-gray-100 pt-2 mt-1">
              <span>Total Paid</span><span>₹{order.total_amount.toFixed(2)}</span>
            </div>
          </div>

          {order.delivery_slot && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Clock size={12} className="text-[#4CAF50]" />
              Delivery Slot: <span className="font-medium text-gray-700">{order.delivery_slot}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function TransactionsPage() {
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    ordersApi.list()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = orders.filter((o) => {
    if (filter === "All") return true;
    if (filter === "Delivered") return o.status === "delivered";
    if (filter === "Active") return ["placed", "confirmed", "out_for_delivery"].includes(o.status);
    if (filter === "Cancelled") return o.status === "cancelled";
    return true;
  });

  const totalSpent = orders
    .filter((o) => o.payment_status === "completed")
    .reduce((sum, o) => sum + o.total_amount, 0);

  return (
    <div className="min-h-screen bg-[#f5faf5]">
      <Header />
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-gray-800">My Orders</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track and manage your orders</p>
        </div>

        <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-3 mb-5">
          <div className="bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm">
            <p className="text-xl font-bold text-gray-800">{orders.length}</p>
            <p className="text-xs text-gray-400 mt-0.5">Total Orders</p>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm">
            <p className="text-xl font-bold text-[#2d7a2d]">{orders.filter((o) => o.status === "delivered").length}</p>
            <p className="text-xs text-gray-400 mt-0.5">Delivered</p>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm">
            <p className="text-lg font-bold text-gray-800">₹{totalSpent.toFixed(0)}</p>
            <p className="text-xs text-gray-400 mt-0.5">Total Spent</p>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 mb-5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === f ? "bg-[#2d7a2d] text-white shadow-sm" : "bg-white text-gray-600 border border-gray-200 hover:border-[#4CAF50]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-32 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center">
            <ShoppingBag size={40} className="text-gray-200 mx-auto mb-3" />
            <p className="font-semibold text-gray-500">No orders found</p>
            <p className="text-xs text-gray-400 mt-1">Your orders will appear here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((order) => <TransactionCard key={order.id} order={order} />)}
          </div>
        )}
      </div>
    </div>
  );
}
