/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { CartItem } from '../types/cart';
import { initialCartItems } from '../data/cartData';

interface AddItemPayload {
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (payload: AddItemPayload) => void;
  updateQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  setItems: (items: CartItem[]) => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(initialCartItems);

  function addItem(payload: AddItemPayload) {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.name === payload.name && i.description === payload.description,
      );
      if (existing) {
        return prev.map((i) =>
          i.name === payload.name && i.description === payload.description
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        );
      }
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random()}`,
          quantity: 1,
          badge: 'FRESH',
          ...payload,
        },
      ];
    });
  }

  function updateQty(id: string, delta: number) {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i))
        .filter((i) => i.quantity > 0),
    );
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  const cartCount = items.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, setItems, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
