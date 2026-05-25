import { api } from './client';

export interface ApiProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  old_price?: number;
  image_url: string;
  badge?: string;
  category_id: string;
  category?: { id: string; name: string; slug: string };
  variants?: ApiVariant[];
  in_stock: boolean;
  rating?: number;
  review_count?: number;
}

export interface ApiVariant {
  id: string;
  name: string;       // e.g. "500g"
  price: number;
  old_price?: number;
  in_stock: boolean;
}

export interface ApiCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
}

export interface ProductsQuery {
  category_id?: string;
  q?: string;
}

export const productsApi = {
  list: (params?: ProductsQuery) => {
    const qs = new URLSearchParams();
    if (params?.category_id) qs.set('category_id', params.category_id);
    if (params?.q) qs.set('q', params.q);
    const query = qs.toString();
    return api.get<ApiProduct[]>(`/products${query ? `?${query}` : ''}`);
  },

  get: (id: string) => api.get<ApiProduct>(`/products/${id}`),
};

export const categoriesApi = {
  list: () => api.get<ApiCategory[]>('/categories'),
  get: (id: string) => api.get<ApiCategory>(`/categories/${id}`),
};
