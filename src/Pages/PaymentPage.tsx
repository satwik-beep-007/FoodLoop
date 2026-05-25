import { Lock, Loader, ChevronRight, Utensils } from 'lucide-react';
import { useState } from 'react';
import { DELIVERY_CHARGE, PACKAGING_CHARGE, SAVINGS } from '../data/cartData';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

type Step = 'Cart' | 'Checkout' | 'Payment' | 'Success';
const steps: Step[] = ['Cart', 'Checkout', 'Payment', 'Success'];

interface Props {
  selectedPayment: string;
  total: number;
  onSuccess: () => void;
  onBack: () => void;
  loading?: boolean;
}

function Stepper({ current }: { current: Step }) {
  return (
    <div className="bg-white border-b border-gray-100">
      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {steps.map((step, idx) => {
            const isActive = step === current;
            const isPast = steps.indexOf(current) > idx;
            return (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    isActive || isPast ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {isPast ? '✓' : idx + 1}
                  </div>
                  <span className={`text-[11px] font-semibold ${isActive || isPast ? 'text-red-600' : 'text-gray-400'}`}>
                    {step}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-1 mb-4 rounded ${isPast ? 'bg-red-600' : 'bg-gray-200'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const paymentLabels: Record<string, { label: string; icon: string }> = {
  upi: { label: 'UPI', icon: '₹' },
  card: { label: 'Credit / Debit Card', icon: '💳' },
  cod: { label: 'Cash on Delivery', icon: '💵' },
  netbanking: { label: 'Net Banking', icon: '🏦' },
};

export function PaymentPage({ selectedPayment, total, onSuccess }: Props) {
  const { items, cartTotal } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  function handlePlaceOrder() {
    setIsProcessing(true);
    setTimeout(() => onSuccess(), 2500);
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="fixed left-0 top-1/2 opacity-10 pointer-events-none select-none -translate-y-1/2">
        <Utensils size={80} className="text-rose-300 -rotate-45" />
      </div>

      <Header />
      <Stepper current="Payment" />

      <main className="max-w-2xl mx-auto px-4 pb-32 pt-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Confirm Payment</h1>
          <p className="text-sm text-gray-500 mb-6">Complete your payment to place the order</p>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border border-red-100 p-6 mb-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs text-gray-600 mb-1">Payment Method</p>
                <p className="text-lg font-bold text-gray-900">
                  {paymentLabels[selectedPayment]?.label}
                </p>
              </div>
              <div className="text-3xl">{paymentLabels[selectedPayment]?.icon}</div>
            </div>
            <div className="border-t border-red-100 pt-4">
              <p className="text-xs text-gray-600 mb-2">Total Amount</p>
              <p className="text-3xl font-extrabold text-red-600">₹{total}</p>
              <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
                <Utensils size={12} className="text-rose-500" />
                Your fresh chicken will arrive in 30–40 mins
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-xs font-semibold text-gray-600 mb-3">Order Summary</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Items ({items.length})</span>
                <span className="font-semibold text-gray-900">₹{cartTotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery & Packaging</span>
                <span className="font-semibold text-gray-900">₹{DELIVERY_CHARGE + PACKAGING_CHARGE}</span>
              </div>
              <div className="flex justify-between text-red-600">
                <span>Savings</span>
                <span className="font-bold">-₹{SAVINGS}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-base">
                <span>To Pay</span>
                <span className="text-red-600">₹{total}</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
            <Lock size={16} className="text-blue-700 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold text-blue-900">Secure & Encrypted</p>
              <p className="text-xs text-blue-700 mt-1">
                Your payment is protected by bank-level encryption. No data stored on our servers.
              </p>
            </div>
          </div>

          {isProcessing && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3 mb-4 animate-pulse">
              <Loader size={18} className="text-red-600 animate-spin" />
              <div>
                <p className="font-semibold text-red-900">Processing Payment</p>
                <p className="text-xs text-red-700 mt-0.5">Please wait...</p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <p className="text-xs font-semibold text-gray-600 mb-3">Items in Your Order</p>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>
                <span className="font-semibold text-gray-900">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-20">
        <div className="max-w-2xl mx-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 bg-gray-50">
          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing}
            className={`w-full rounded-2xl py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 shadow-lg transition-all ${
              isProcessing ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 active:scale-[0.99]'
            } text-white`}
          >
            <div className="flex items-center gap-2">
              <Lock size={16} />
              <span className="text-sm font-semibold opacity-90">Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-base sm:text-lg">
              {isProcessing ? (
                <><Loader size={16} className="animate-spin" /> Processing...</>
              ) : (
                <>
                  Complete Payment
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <ChevronRight size={16} className="text-red-600" />
                  </div>
                </>
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
