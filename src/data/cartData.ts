import type { CartItem, Address, DeliverySlot } from '../types/cart';
import { meatImages } from './meatImages';

export const initialCartItems: CartItem[] = [
  {
    id: '1',
    name: 'Chicken Breast Cut',
    description: '500g | Boneless Premium Quality',
    price: 249,
    quantity: 1,
    image: meatImages.chickenBreast,
    badge: 'FRESH',
  },
  {
    id: '2',
    name: 'Chicken Drumsticks',
    description: '500g | Juicy & Farm Fresh',
    price: 199,
    quantity: 1,
    image: meatImages.chickenDrumsticks,
    badge: 'FRESH',
  },
  {
    id: '3',
    name: 'Chicken Wings',
    description: '500g | Tender & Fresh',
    price: 179,
    quantity: 1,
    image: meatImages.chickenWings,
    badge: 'FRESH',
  },
  {
    id: '4',
    name: 'Chicken Curry Cut',
    description: '500g | Home-Style Curry Cut',
    price: 199,
    quantity: 1,
    image: meatImages.chickenCurry,
    badge: 'FRESH',
  },
];

export const defaultAddress: Address = {
  name: 'Rohan Sharma',
  tag: 'HOME',
  line1: '123, Green Avenue, Sector 45,',
  line2: 'Hyderabad, Telangana - 500001',
  phone: '+91 98765 43210',
};

export const deliverySlots: DeliverySlot[] = [
  { id: 'express', label: 'Today', time: '30–40 mins', badge: 'FASTEST' },
  { id: 'today-eve', label: 'Today', time: '4 PM – 6 PM' },
  { id: 'tomorrow', label: 'Tomorrow', time: '10 AM – 12 PM' },
];

export const DELIVERY_CHARGE = 40;
export const PACKAGING_CHARGE = 10;
export const FREE_DELIVERY_THRESHOLD = 500;
export const SAVINGS = 40;
