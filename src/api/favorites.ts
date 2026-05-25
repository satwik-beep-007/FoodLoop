import { api } from './client';
import type { ApiProduct } from './products';

export interface ApiFavorite {
  id: string;
  user_id: string;
  product_id: string;
  product: ApiProduct;
  created_at: string;
}

export const favoritesApi = {
  list: () => api.get<ApiFavorite[]>('/favorites'),

  add: (productId: string) =>
    api.post<ApiFavorite>(`/favorites/${productId}`),

  remove: (productId: string) =>
    api.delete<void>(`/favorites/${productId}`),
};
