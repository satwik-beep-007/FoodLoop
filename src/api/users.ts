import { api } from './client';

export interface ApiProfile {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  role: string;
  created_at: string;
}

export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
}

export interface ApiAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface CreateAddressPayload {
  label: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export const usersApi = {
  me: () => api.get<ApiProfile>('/users/me'),

  updateProfile: (payload: UpdateProfilePayload) =>
    api.put<ApiProfile>('/users/me/profile', payload),

  listAddresses: () => api.get<ApiAddress[]>('/users/me/addresses'),

  addAddress: (payload: CreateAddressPayload) =>
    api.post<ApiAddress>('/users/me/addresses', payload),

  deleteAddress: (id: string) =>
    api.delete<void>(`/users/me/addresses/${id}`),
};
