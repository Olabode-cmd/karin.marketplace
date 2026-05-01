export const API_CONFIG = {
  BASE_URL: 'https://dummyjson.com',
} as const;

// Paystack TEST public key: safe to commit, cannot process real transactions.
// Secret key (sk_test_*), never used client-side and is not included.
export const PAYSTACK_CONFIG = {
  PUBLIC_KEY: "pk_test_ae6cc241aadd01a17abb7a0272016cd504c4b1a7",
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
