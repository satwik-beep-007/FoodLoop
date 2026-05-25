export interface CartItem {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
  badge?: string;
}

export interface Address {
  name: string;
  tag: string;
  line1: string;
  line2: string;
  phone: string;
}

export type DeliverySlot = {
  id: string;
  label: string;
  time: string;
  badge?: string;
};

export type PaymentMethod = {
  id: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
};
