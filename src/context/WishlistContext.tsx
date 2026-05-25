/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { favoritesApi } from '../api/favorites';
import { isAuthenticated } from '../api/auth';

export interface WishlistItem {
  id: string;           // productId (backend product id)
  name: string;
  subtitle: string;
  price: number;
  oldPrice: number;
  image: string;
  badge?: string;
  category: 'chicken' | 'fruit' | 'vegetable';
  inStock: boolean;
}

interface WishlistContextType {
  items: WishlistItem[];
  addItem: (item: WishlistItem) => void;
  removeItem: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  wishlistCount: number;
  syncing: boolean;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [syncing, setSyncing] = useState(false);

  // Load favorites from backend on mount if logged in
  const loadFavorites = useCallback(async () => {
    if (!isAuthenticated()) return;
    setSyncing(true);
    try {
      const favorites = await favoritesApi.list();
      const mapped: WishlistItem[] = favorites.map((fav) => {
        const p = fav.product;
        const cat = p.category?.slug?.toLowerCase() || '';
        return {
          id: p.id,
          name: p.name,
          subtitle: p.description || '',
          price: p.price,
          oldPrice: p.old_price ?? p.price,
          image: p.image_url,
          badge: p.badge,
          category: cat.includes('fruit')
            ? 'fruit'
            : cat.includes('veg')
            ? 'vegetable'
            : 'chicken',
          inStock: p.in_stock,
        };
      });
      setItems(mapped);
    } catch {
      // silently fail — keep local state
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  async function addItem(item: WishlistItem) {
    // Optimistic update
    setItems((prev) => {
      if (prev.find((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
    // Persist to backend
    if (isAuthenticated()) {
      try {
        await favoritesApi.add(item.id);
      } catch {
        // Rollback on failure
        setItems((prev) => prev.filter((i) => i.id !== item.id));
      }
    }
  }

  async function removeItem(id: string) {
    const previous = items.find((i) => i.id === id);
    // Optimistic update
    setItems((prev) => prev.filter((i) => i.id !== id));
    // Persist to backend
    if (isAuthenticated() && previous) {
      try {
        await favoritesApi.remove(id);
      } catch {
        // Rollback on failure
        setItems((prev) => [...prev, previous]);
      }
    }
  }

  function isWishlisted(id: string) {
    return items.some((i) => i.id === id);
  }

  return (
    <WishlistContext.Provider
      value={{ items, addItem, removeItem, isWishlisted, wishlistCount: items.length, syncing }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
