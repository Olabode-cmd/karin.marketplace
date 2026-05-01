import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, AddToCartPayload, UpdateCartItemPayload } from '@/types/cart';
import { APP_CONFIG } from '@/constants/config';
import { dummyDollarToNaira } from '@/utils/currency';

const cartKey = (username: string) => `cart_${username}`;

const calcTotals = (items: CartItem[]) => {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * APP_CONFIG.TAX_RATE;
  const shipping = items.length > 0 ? APP_CONFIG.SHIPPING_COST : 0;
  return { subtotal, tax, shipping, total: subtotal + tax + shipping };
};

const load = async (username: string): Promise<CartItem[]> => {
  try {
    const raw = await AsyncStorage.getItem(cartKey(username));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const save = async (username: string, items: CartItem[]): Promise<void> => {
  await AsyncStorage.setItem(cartKey(username), JSON.stringify(items));
};

export const cartStore = {
  getCart: async (username: string) => {
    const items = await load(username);
    return { items, ...calcTotals(items), updatedAt: new Date().toISOString() };
  },

  addItem: async (username: string, { product, quantity }: AddToCartPayload): Promise<CartItem[]> => {
    const items = await load(username);
    const existing = items.find((i) => i.productId === product.id);
    const price = dummyDollarToNaira(product.price * (1 - product.discountPercentage / 100));

    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({
        productId: product.id,
        title: product.title,
        price,
        thumbnail: product.thumbnail,
        quantity,
      });
    }

    await save(username, items);
    return items;
  },

  updateQuantity: async (username: string, { productId, quantity }: UpdateCartItemPayload): Promise<CartItem[]> => {
    const items = await load(username);
    const index = items.findIndex((i) => i.productId === productId);
    if (index === -1) return items;

    if (quantity <= 0) {
      items.splice(index, 1);
    } else {
      items[index].quantity = quantity;
    }

    await save(username, items);
    return items;
  },

  removeItem: async (username: string, productId: number): Promise<CartItem[]> => {
    const items = (await load(username)).filter((i) => i.productId !== productId);
    await save(username, items);
    return items;
  },

  clear: async (username: string): Promise<void> => {
    await AsyncStorage.removeItem(cartKey(username));
  },
};
