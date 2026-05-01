import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cartStore } from '@/store/cart-store';
import { QUERY_KEYS } from '@/constants/config';
import { AddToCartPayload, UpdateCartItemPayload } from '@/types/cart';
import { Product } from '@/types';
import { authService } from '@/services/auth';
import Toast from 'react-native-toast-message';

const getUsername = () => authService.getStoredUsername();

export const useCart = () => {
  const queryClient = useQueryClient();

  const { data: username } = useQuery({
    queryKey: ['username'],
    queryFn: getUsername,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const { data: cart } = useQuery({
    queryKey: [QUERY_KEYS.CART, username],
    queryFn: () => cartStore.getCart(username!),
    enabled: !!username,
    staleTime: 0,
  });

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CART] });

  const addToCart = useMutation({
    mutationFn: async (payload: AddToCartPayload) => {
      const user = await getUsername();
      if (!user) throw new Error('Not authenticated');
      return cartStore.addItem(user, payload);
    },
    onSuccess: () => {
      invalidate();
      Toast.show({ type: 'success', text1: 'Added to cart' });
    },
    onError: () => {
      Toast.show({ type: 'error', text1: 'Failed to add to cart' });
    },
  });

  const updateQuantity = useMutation({
    mutationFn: async (payload: UpdateCartItemPayload) => {
      const user = await getUsername();
      if (!user) throw new Error('Not authenticated');
      return cartStore.updateQuantity(user, payload);
    },
    onSuccess: invalidate,
  });

  const removeItem = useMutation({
    mutationFn: async (productId: number) => {
      const user = await getUsername();
      if (!user) throw new Error('Not authenticated');
      return cartStore.removeItem(user, productId);
    },
    onSuccess: () => {
      invalidate();
      Toast.show({ type: 'success', text1: 'Item removed' });
    },
  });

  const clearCart = useMutation({
    mutationFn: async () => {
      const user = await getUsername();
      if (!user) throw new Error('Not authenticated');
      return cartStore.clear(user);
    },
    onSuccess: invalidate,
  });

  const isInCart = (productId: number) =>
    cart?.items.some((i) => i.productId === productId) ?? false;

  const getQuantity = (productId: number) =>
    cart?.items.find((i) => i.productId === productId)?.quantity ?? 0;

  return {
    cart,
    items: cart?.items ?? [],
    itemCount: cart?.items.reduce((sum, i) => sum + i.quantity, 0) ?? 0,
    isInCart,
    getQuantity,
    addToCart: (product: Product, quantity = 1) =>
      addToCart.mutate({ product, quantity }),
    updateQuantity: (productId: number, quantity: number) =>
      updateQuantity.mutate({ productId, quantity }),
    removeItem: (productId: number) => removeItem.mutate(productId),
    clearCart: () => clearCart.mutate(),
    isAdding: addToCart.isPending,
  };
};
