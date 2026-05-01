import { Product } from './product';

export interface CartItem {
  productId: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  updatedAt: string;
}

export interface Order {
  id: string;
  username: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'paid';
  createdAt: string;
  paymentReference: string;
}

export type OrderStatus = 'paid';

export interface AddToCartPayload {
  product: Product;
  quantity: number;
}

export interface UpdateCartItemPayload {
  productId: number;
  quantity: number;
}
