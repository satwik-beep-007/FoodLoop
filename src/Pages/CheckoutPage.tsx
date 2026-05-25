import { MapPin, Phone, Clock, ChevronRight, Lock, Utensils } from 'lucide-react';
import { useState } from 'react';
import { defaultAddress, deliverySlots, DELIVERY_CHARGE, PACKAGING_CHARGE, SAVINGS } from '../data/cartData';
import { FreshBadge } from '../components/FreshBadge';
import { QuantityControl } from '../components/QuantityControl';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

type Step = 'Cart' | 'Checkout' | 'Payment' | 'Success';
const steps: Step[] = ['Cart', 'Checkout', 'Payment', 'Success'];

interface Props {
  onBack: () => void;
  onPayment?: (paymentMethod: string) => void;
}

const paymentOptions = [
  {
    id: 'upi',
    label: 'UPI',
    sub: 'Pay using any UPI app',
    icon: (
      <div className="flex items-center gap-0.5">
        <span className="text-blue-700 font-black text-xs">UPI</span>
        <div className="flex gap-0.5 ml-1">
          <div className="w-2 h-3 bg-orange-500 rounded-sm" />
          <div className="w-2 h-3 bg-green-600 rounded-sm" />
          <div className="w-2 h-3 bg-blue-700 rounded-sm" />
        </div>
      </div>
    ),
  },
  {
    id: 'card',
    label: 'Credit / Debit Card',
    sub: 'Visa, Mastercard, RuPay',
    icon: (
      <div className="flex items-center gap-1">
        <div className="bg-blue-700 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">VISA</div>
        <div className="w-5 h-5 rounded-full bg-red-500 opacity-80" />
        <div className="w-5 h-5 rounded-full bg-yellow-400 -ml-2" />
      </div>
    ),
  },
  {
    id: 'cod',
    label: 'Cash on Delivery',
    sub: 'Pay when your order arrives',
    icon: (
      <div className="bg-orange-100 text-orange-700 p-1.5 rounded-full">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </div>
    ),
  },
  {
    id: 'netbanking',
    label: 'Net Banking',
    sub: 'All major banks supported',
    icon: (
      <div className="bg-blue-50 text-blue-700 p-1.5 rounded-full">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      </div>
    ),
  },
];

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

export function CheckoutPage({ onBack, onPayment }: Props) {
  const { items, updateQty } = useCart();
  const [selectedSlot, setSelectedSlot] = useState('express');
  const [selectedPayment, setSelectedPayment] = useState('upi');

  const itemTotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const toPay = itemTotal + DELIVERY_CHARGE + PACKAGING_CHARGE - SAVINGS;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="fixed right-0 bottom-40 opacity-10 pointer-events-none select-none">
        <Utensils size={80} className="text-rose-300 rotate-12" />
      </div>

      <Header />
      <Stepper current="Checkout" />

      <main className="max-w-5xl mx-auto px-4 pb-32 pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
            <h2 className="font-bold text-gray-900">Delivery Address</h2>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin size={18} className="text-red-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-bold text-gray-900 text-sm">{defaultAddress.name}</p>
                <span className="bg-red-100 text-red-700 text-[10px] font-bold px-1.5 py-0.5 rounded">
                  {defaultAddress.tag}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                {defaultAddress.line1}<br />{defaultAddress.line2}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <Phone size={12} className="text-red-600" />
                <p className="text-xs text-red-600 font-medium">{defaultAddress.phone}</p>
              </div>
            </div>
          </div>
          <div className="border-t border-dashed border-gray-200 mt-3 pt-3">
            <button className="flex items-center gap-1 text-red-600 font-semibold text-sm hover:gap-2 transition-all">
              <MapPin size={14} /> Change Address <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Delivery Slot */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
              <h2 className="font-bold text-gray-900">Delivery Slot</h2>
            </div>
            <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
              <Clock size={20} className="text-red-600" />
            </div>
          </div>
          <div className="space-y-2">
            {deliverySlots.map((slot) => (
              <button
                key={slot.id}
                onClick={() => setSelectedSlot(slot.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                  selectedSlot === slot.id
                    ? 'border-red-600 bg-red-50'
                    : 'border-gray-100 bg-gray-50 hover:border-red-200'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  selectedSlot === slot.id ? 'border-red-600' : 'border-gray-300'
                }`}>
                  {selectedSlot === slot.id && <div className="w-2.5 h-2.5 rounded-full bg-red-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900">{slot.label}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-gray-500">{slot.time}</p>
                    {slot.badge && (
                      <span className="bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        {slot.badge}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
            <Utensils size={12} className="text-rose-500" />
            Fresh chicken delivered on time, every time
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
              <h2 className="font-bold text-gray-900">Order Items ({items.length})</h2>
            </div>
            <button onClick={onBack} className="flex items-center gap-1 text-red-600 font-semibold text-sm">
              Edit Cart <ChevronRight size={13} />
            </button>
          </div>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col min-[420px]:flex-row min-[420px]:items-center gap-3">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  {item.badge && <FreshBadge />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.description}</p>
                  <p className="text-sm font-bold text-red-600 mt-0.5">₹{item.price}</p>
                </div>
                <div className="flex items-center justify-between min-[420px]:justify-end gap-3 flex-shrink-0 w-full min-[420px]:w-auto">
                  <QuantityControl
                    quantity={item.quantity}
                    onIncrease={() => updateQty(item.id, 1)}
                    onDecrease={() => updateQty(item.id, -1)}
                  />
                  <span className="text-sm font-bold text-gray-800 w-14 text-right">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold">4</div>
            <h2 className="font-bold text-gray-900">Payment Method</h2>
          </div>
          <div className="space-y-2">
            {paymentOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedPayment(opt.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                  selectedPayment === opt.id ? 'border-red-600 bg-red-50' : 'border-gray-100 hover:border-red-200'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  selectedPayment === opt.id ? 'border-red-600' : 'border-gray-300'
                }`}>
                  {selectedPayment === opt.id && <div className="w-2.5 h-2.5 rounded-full bg-red-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900">{opt.label}</p>
                  <p className="text-xs text-gray-500">{opt.sub}</p>
                </div>
                <div className="flex-shrink-0">{opt.icon}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Price Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold">5</div>
            <h2 className="font-bold text-gray-900">Price Details</h2>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Item Total ({items.length} items)</span>
              <span>₹{itemTotal}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Charges</span>
              <span>₹{DELIVERY_CHARGE}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Packaging Charges</span>
              <span>₹{PACKAGING_CHARGE}</span>
            </div>
            <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between font-bold text-gray-900 text-base">
              <span>To Pay</span>
              <span className="text-red-600">₹{toPay}</span>
            </div>
          </div>
          <div className="mt-3 bg-red-50 border border-red-100 rounded-xl p-3 flex items-center gap-2">
            <Utensils size={16} className="text-rose-600 flex-shrink-0" />
            <p className="text-xs text-gray-700">
              You saved <span className="font-bold text-red-600">₹{SAVINGS}.00</span> on this order
            </p>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-20">
        <div className="max-w-5xl mx-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 bg-gray-50">
          <button
            onClick={() => onPayment?.(selectedPayment)}
            className="w-full bg-red-600 text-white rounded-2xl py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 shadow-lg hover:bg-red-700 active:scale-[0.99] transition-all"
          >
            <div className="flex items-center gap-2">
              <Lock size={16} />
              <span className="text-sm font-semibold opacity-90">Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-base sm:text-lg">
              Place Order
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
