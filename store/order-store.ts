import AsyncStorage from '@react-native-async-storage/async-storage';
import { Order, Cart } from '@/types/cart';

const ordersKey = (username: string) => `orders_${username}`;

const load = async (username: string): Promise<Order[]> => {
  try {
    const raw = await AsyncStorage.getItem(ordersKey(username));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const save = async (username: string, orders: Order[]): Promise<void> => {
  await AsyncStorage.setItem(ordersKey(username), JSON.stringify(orders));
};

export const orderStore = {
  getOrders: async (username: string): Promise<Order[]> => {
    return load(username);
  },

  createOrder: async (username: string, cart: Cart, paymentReference: string): Promise<Order> => {
    const orders = await load(username);

    const order: Order = {
      id: `ORD-${Date.now()}`,
      username,
      items: cart.items,
      subtotal: cart.subtotal,
      tax: cart.tax,
      shipping: cart.shipping,
      total: cart.total,
      status: 'paid',
      createdAt: new Date().toISOString(),
      paymentReference,
    };

    orders.unshift(order);
    await save(username, orders);
    return order;
  },
};
