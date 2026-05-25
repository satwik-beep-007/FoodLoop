import { CheckCircle, MapPin, Phone, Clock, Truck, ShoppingBag, Utensils } from 'lucide-react';
import { defaultAddress, DELIVERY_CHARGE, PACKAGING_CHARGE, SAVINGS } from '../data/cartData';
import Header from '../components/Header';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

type Step = 'Cart' | 'Checkout' | 'Payment' | 'Success';
const steps: Step[] = ['Cart', 'Checkout', 'Payment', 'Success'];

interface Props {
  total: number;
  orderId: string;
  onNewOrder: () => void;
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

export function SuccessPage({ total, orderId, onNewOrder }: Props) {
  const navigate = useNavigate();
  const { items, cartTotal } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="fixed left-0 top-20 opacity-10 pointer-events-none select-none">
        <Utensils size={100} className="text-rose-300 -rotate-45" />
      </div>
      <div className="fixed right-0 bottom-0 opacity-10 pointer-events-none select-none">
        <Utensils size={120} className="text-amber-300 rotate-12" />
      </div>

      <Header />
      <Stepper current="Success" />

      <main className="max-w-2xl mx-auto px-4 pb-24 pt-8 relative z-10">
        {/* Success animation */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-red-200 rounded-full blur-xl opacity-50 animate-pulse" />
              <div className="relative w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle size={40} className="text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Order Placed! 🎉</h1>
          <p className="text-gray-500 text-sm">Your fresh chicken is being prepared and will arrive soon</p>
        </div>

        {/* Order ID */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4 text-center">
          <p className="text-xs text-gray-500 mb-2">Order ID</p>
          <p className="text-2xl font-extrabold text-red-600 font-mono tracking-wider">{orderId}</p>
        </div>

        {/* Delivery info cards */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} className="text-red-600" />
              <p className="text-xs text-gray-600">Delivery Time</p>
            </div>
            <p className="text-lg font-extrabold text-gray-900">30–40 mins</p>
            <p className="text-xs text-red-600 font-medium mt-1">Track your order</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Truck size={16} className="text-red-600" />
              <p className="text-xs text-gray-600">Delivery Partner</p>
            </div>
            <p className="text-lg font-extrabold text-gray-900">On its way</p>
            <p className="text-xs text-red-600 font-medium mt-1">Live tracking active</p>
          </div>
        </div>

        {/* Delivery address */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin size={16} className="text-red-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-600 mb-1">Delivery Address</p>
              <p className="font-semibold text-gray-900">{defaultAddress.name}</p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                {defaultAddress.line1}<br />{defaultAddress.line2}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <Phone size={12} className="text-red-600" />
                <p className="text-xs text-gray-600">{defaultAddress.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
          <p className="text-sm font-bold text-gray-900 mb-3">Order Summary</p>
          <div className="space-y-2 mb-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.description} × {item.quantity}</p>
                  </div>
                </div>
                <span className="font-semibold text-gray-900 ml-2">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-3 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery & Packaging</span>
              <span>₹{DELIVERY_CHARGE + PACKAGING_CHARGE}</span>
            </div>
            <div className="flex justify-between text-red-600 font-medium">
              <span>Savings</span>
              <span>-₹{SAVINGS}</span>
            </div>
            <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-base">
              <span>Total Paid</span>
              <span className="text-red-600">₹{total}</span>
            </div>
          </div>
        </div>

        {/* What's next */}
        <div className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-4">
          <p className="text-sm font-bold text-red-900 mb-3">What's Next?</p>
          <div className="space-y-2.5">
            {[
              { step: 1, title: 'Track Your Order', desc: 'Get real-time updates on your delivery' },
              { step: 2, title: 'Receive Fresh Chicken', desc: 'Your order arrives hygienically packed' },
              { step: 3, title: 'Rate & Review', desc: 'Share your experience with us' },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {item.step}
                </div>
                <div>
                  <p className="text-xs font-semibold text-red-900">{item.title}</p>
                  <p className="text-xs text-red-700 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Confirmation note */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
          <Utensils size={20} className="text-rose-500 mx-auto mb-2" />
          <p className="text-sm text-gray-700">
            A confirmation has been sent to{' '}
            <span className="font-semibold text-gray-900">your registered number</span>
          </p>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-20">
        <div className="max-w-2xl mx-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 bg-gray-50 flex flex-col min-[420px]:flex-row gap-3">
          <button
            onClick={onNewOrder}
            className="flex-1 bg-white border-2 border-red-600 text-red-600 rounded-2xl py-3.5 font-bold hover:bg-red-50 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <ShoppingBag size={16} />
            New Order
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex-1 bg-red-600 text-white rounded-2xl py-3.5 font-bold hover:bg-red-700 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
