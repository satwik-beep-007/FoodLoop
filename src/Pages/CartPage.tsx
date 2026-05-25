import { FileText, ChevronRight, Trash2, Truck, Utensils } from 'lucide-react';
import {
  DELIVERY_CHARGE,
  PACKAGING_CHARGE,
  FREE_DELIVERY_THRESHOLD,
  SAVINGS,
} from '../data/cartData';
import { FreshBadge } from '../components/FreshBadge';
import { QuantityControl } from '../components/QuantityControl';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

interface Props {
  onCheckout: () => void;
}

export function CartPage({ onCheckout }: Props) {
  const { items, updateQty, removeItem, cartTotal } = useCart();

  const toPay = cartTotal + DELIVERY_CHARGE + PACKAGING_CHARGE - SAVINGS;
  const remaining = FREE_DELIVERY_THRESHOLD - cartTotal;
  const progress = Math.min((cartTotal / FREE_DELIVERY_THRESHOLD) * 100, 100);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="fixed left-0 top-40 opacity-10 pointer-events-none select-none">
        <Utensils size={64} className="text-rose-300 -rotate-45" />
      </div>
      <div className="fixed right-0 bottom-32 opacity-10 pointer-events-none select-none">
        <Utensils size={80} className="text-amber-300 rotate-12" />
      </div>

      <Header />

      <main className="max-w-3xl mx-auto px-4 pb-32 pt-4 sm:pt-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">
              My Cart <span className="text-gray-400">({items.length})</span>
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">{items.length} items in your cart</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-3 py-2.5 flex items-center gap-2.5">
            <div className="w-9 h-9 bg-red-50 rounded-full flex items-center justify-center">
              <Truck size={16} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">
                Deliver to <span className="font-semibold text-gray-800">Home</span>
              </p>
              <p className="text-xs font-bold text-red-600">30–40 mins</p>
            </div>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center mt-8">
            <Utensils size={48} className="text-rose-200 mx-auto mb-4" />
            <h3 className="font-bold text-gray-700 text-lg mb-2">Your cart is empty</h3>
            <p className="text-gray-400 text-sm">Add some fresh chicken cuts to get started!</p>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-3 flex items-start sm:items-center gap-3"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {item.badge && <FreshBadge />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-gray-900 text-sm leading-tight">{item.name}</h3>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-2 text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                    <p className="text-sm font-bold text-red-600 mt-1">₹{item.price}</p>
                    <div className="mt-2">
                      <QuantityControl
                        quantity={item.quantity}
                        onIncrease={() => updateQty(item.id, 1)}
                        onDecrease={() => updateQty(item.id, -1)}
                        variant="solid"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {remaining > 0 && (
              <div className="mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Truck size={20} className="text-red-600" />
                    <p className="text-sm text-gray-700">
                      Add <span className="font-bold text-gray-900">₹{remaining} more</span> for
                    </p>
                  </div>
                  <button className="flex items-center gap-1 text-xs text-red-600 font-semibold">
                    <ChevronRight size={12} />
                  </button>
                </div>
                <p className="text-sm font-bold text-red-600 mb-2">FREE DELIVERY</p>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-600 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <FileText size={16} className="text-red-600" />
                <h2 className="font-bold text-gray-900">Bill Summary</h2>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Item Total ({items.length} items)</span>
                  <span>₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charges</span>
                  <span className={cartTotal >= FREE_DELIVERY_THRESHOLD ? 'line-through text-gray-400' : ''}>
                    ₹{DELIVERY_CHARGE}
                  </span>
                </div>
                {cartTotal >= FREE_DELIVERY_THRESHOLD && (
                  <div className="flex justify-between text-green-600 font-medium text-xs">
                    <span>Free Delivery Applied 🎉</span>
                    <span>-₹{DELIVERY_CHARGE}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Packaging Charges</span>
                  <span>₹{PACKAGING_CHARGE}</span>
                </div>
                <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between font-bold text-gray-900 text-base">
                  <span>To Pay</span>
                  <span>₹{toPay}</span>
                </div>
              </div>
            </div>

            <div className="mt-3 bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center justify-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Utensils size={18} className="text-rose-600" />
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-600">You saved</p>
                <p className="text-xl font-extrabold text-red-600">₹{SAVINGS}.00</p>
              </div>
            </div>
          </>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-20">
        <div className="max-w-3xl mx-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 bg-gray-50">
          <button
            onClick={onCheckout}
            disabled={items.length === 0}
            className="w-full bg-red-600 disabled:bg-gray-300 text-white rounded-2xl py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 shadow-lg hover:bg-red-700 active:scale-[0.99] transition-all"
          >
            <div className="flex items-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span className="text-sm font-semibold opacity-90">100% Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-base sm:text-lg">
              Proceed to Checkout
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <ChevronRight size={16} className="text-red-600" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
