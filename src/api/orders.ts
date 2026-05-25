import { api } from './client';

export interface OrderItem {
  product_variant_id: string;
  quantity: number;
}

export interface PlaceOrderPayload {
  items: OrderItem[];
}

export interface ApiOrder {
  id: string;
  order_number: string;
  status: string;
  total_amount: number;
  item_total: number;
  delivery_charges: number;
  packaging_charges: number;
  discount: number;
  payment_method: string;
  payment_status: string;
  delivery_slot?: string;
  delivery_address?: Record<string, string>;
  items: Array<{
    id: string;
    product_variant_id: string;
    quantity: number;
    unit_price: number;
    product?: {
      id: string;
      name: string;
      image_url: string;
    };
    variant?: {
      id: string;
      name: string;
    };
  }>;
  created_at: string;
  updated_at: string;
}

export const ordersApi = {
  place: (payload: PlaceOrderPayload) =>
    api.post<ApiOrder>('/orders', payload),

  list: () => api.get<ApiOrder[]>('/orders'),

  get: (id: string) => api.get<ApiOrder>(`/orders/${id}`),
};
