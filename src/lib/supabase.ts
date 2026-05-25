import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  name: string;
  description: string;
  weight: string;
  price: number;
  original_price: number | null;
  category: string;
  image_url: string;
  is_fresh: boolean;
  in_stock: boolean;
  created_at: string;
  updated_at: string;
};

export type Transaction = {
  id: string;
  user_id: string | null;
  order_number: string;
  items: Array<{ name: string; qty: number; price: number }>;
  item_total: number;
  delivery_charges: number;
  packaging_charges: number;
  discount: number;
  total_amount: number;
  payment_method: string;
  payment_status: string;
  order_status: string;
  delivery_address: Record<string, string>;
  delivery_slot: string;
  created_at: string;
  updated_at: string;
};

export type Profile = {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  avatar_url: string;
  date_of_birth: string | null;
  gender: string;
  created_at: string;
  updated_at: string;
};

export type Address = {
  id: string;
  user_id: string;
  label: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
  created_at: string;
};

export type PriceUpdateLog = {
  id: string;
  updated_by: string;
  filename: string;
  products_updated: number;
  changes: Array<{ product_id: string; name: string; old_price: number; new_price: number }>;
  created_at: string;
};
