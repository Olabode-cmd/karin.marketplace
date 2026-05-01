export const API_CONFIG = {
  BASE_URL: 'https://dummyjson.com',
} as const;

export const PAYSTACK_CONFIG = {
  PUBLIC_KEY: process.env.EXPO_PUBLIC_PAYSTACK_PUBLIC_KEY || 'pk_test_xxxxxxxxxxxxx',
  SECRET_KEY: process.env.EXPO_PUBLIC_PAYSTACK_SECRET_KEY || 'sk_test_xxxxxxxxxxxxx',
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  CART: 'cart',
  ORDERS: 'orders',
} as const;

export const QUERY_KEYS = {
  PRODUCTS: 'products',
  PRODUCT: 'product',
  CATEGORIES: 'categories',
  CART: 'cart',
  ORDERS: 'orders',
  USER: 'user',
} as const;

export const APP_CONFIG = {
  TAX_RATE: 0.08,
  SHIPPING_COST: 5000,
  CURRENCY: 'NGN',
  CURRENCY_SYMBOL: '₦',
  DOLLAR_TO_NAIRA_MULTIPLIER: 1000,
} as const;
