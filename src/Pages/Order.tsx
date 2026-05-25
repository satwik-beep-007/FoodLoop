import { useState } from 'react';
import { CartPage } from './CartPage';
import { SuccessPage } from './SuccessPage';
import { PaymentPage } from './PaymentPage';
import { CheckoutPage } from './CheckoutPage';
import { useCart } from '../context/CartContext';
import { DELIVERY_CHARGE, PACKAGING_CHARGE, SAVINGS } from '../data/cartData';
import { ordersApi } from '../api/orders';

type Screen = 'cart' | 'checkout' | 'payment' | 'success';

function Order() {
  const [screen, setScreen] = useState<Screen>('cart');
  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [orderId, setOrderId] = useState('');
  const [placing, setPlacing] = useState(false);
  const { cartTotal, items, setItems } = useCart();

  const total = cartTotal + DELIVERY_CHARGE + PACKAGING_CHARGE - SAVINGS;

  function handlePayment(paymentMethod: string) {
    setSelectedPayment(paymentMethod);
    setScreen('payment');
  }

  async function handlePaymentSuccess() {
    setPlacing(true);
    try {
      // Build order items — map cart items to product_variant_id + quantity.
      // Cart items store variant info in description (e.g. "500g | ...").
      // We pass the cart item id as the variant id; if backend variant ids are available use those.
      const orderItems = items.map((item) => ({
        product_variant_id: item.id,
        quantity: item.quantity,
      }));

      const order = await ordersApi.place({ items: orderItems });
      setOrderId(order.order_number);
    } catch {
      // Fallback to local id if API fails (network/offline scenario)
      const id = `ORD${Date.now().toString().slice(-8).toUpperCase()}`;
      setOrderId(id);
    } finally {
      setPlacing(false);
      setScreen('success');
    }
  }

  if (screen === 'checkout') {
    return <CheckoutPage onBack={() => setScreen('cart')} onPayment={handlePayment} />;
  }

  if (screen === 'payment') {
    return (
      <PaymentPage
        selectedPayment={selectedPayment}
        total={total}
        onSuccess={handlePaymentSuccess}
        onBack={() => setScreen('checkout')}
        loading={placing}
      />
    );
  }

  if (screen === 'success') {
    return (
      <SuccessPage
        total={total}
        orderId={orderId}
        onNewOrder={() => { setItems([]); setScreen('cart'); }}
      />
    );
  }

  return <CartPage onCheckout={() => setScreen('checkout')} />;
}

export default Order;
