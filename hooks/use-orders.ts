import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderStore } from '@/store/order-store';
import { cartStore } from '@/store/cart-store';
import { QUERY_KEYS } from '@/constants/config';
import { authService } from '@/services/auth';
import { Cart } from '@/types/cart';

const getUsername = () => authService.getStoredUsername();

export const useOrders = () => {
  const queryClient = useQueryClient();

  const { data: orders = [] } = useQuery({
    queryKey: [QUERY_KEYS.ORDERS],
    queryFn: async () => {
      const username = await getUsername();
      if (!username) return [];
      return orderStore.getOrders(username);
    },
    staleTime: 0,
  });

  const placeOrder = useMutation({
    mutationFn: async ({ cart, paymentReference }: { cart: Cart; paymentReference: string }) => {
      const username = await getUsername();
      if (!username) throw new Error('Not authenticated');
      const order = await orderStore.createOrder(username, cart, paymentReference);
      await cartStore.clear(username);
      return order;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ORDERS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CART] });
    },
  });

  return {
    orders,
    placeOrder: (cart: Cart, paymentReference: string) =>
      placeOrder.mutateAsync({ cart, paymentReference }),
    isPlacing: placeOrder.isPending,
  };
};
