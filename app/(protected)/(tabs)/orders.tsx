import React from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOrders } from '@/hooks/use-orders';
import { H3, H4, Caption, BodyText, StyledText } from '@/components/styled-text';
import { formatNaira } from '@/utils/currency';
import { Order } from '@/types/cart';

const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
  const date = new Date(order.createdAt).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <View className="bg-white border border-gray-100 rounded-2xl p-4 mb-3">
      <View className="flex-row items-start justify-between mb-3">
        <View>
          <StyledText variant="caption" weight="semibold" className="text-gray-900">
            {order.id}
          </StyledText>
          <Caption className="text-gray-400 mt-0.5">{date}</Caption>
        </View>
        <View className="bg-primary/10 px-3 py-1 rounded-full">
          <Caption weight="semibold" className="text-primary capitalize">
            {order.status}
          </Caption>
        </View>
      </View>

      <View className="h-px bg-gray-100 mb-3" />

      <View className="gap-1.5">
        {order.items.slice(0, 2).map((item) => (
          <View key={item.productId} className="flex-row justify-between">
            <Caption className="text-gray-600 flex-1 mr-2" numberOfLines={1}>
              {item.title} × {item.quantity}
            </Caption>
            <Caption weight="medium" className="text-gray-700">
              {formatNaira(item.price * item.quantity)}
            </Caption>
          </View>
        ))}
        {order.items.length > 2 && (
          <Caption className="text-gray-400">
            +{order.items.length - 2} more {order.items.length - 2 === 1 ? 'item' : 'items'}
          </Caption>
        )}
      </View>

      <View className="h-px bg-gray-100 mt-3 mb-3" />

      <View className="flex-row justify-between items-center">
        <Caption className="text-gray-400">{itemCount} {itemCount === 1 ? 'item' : 'items'}</Caption>
        <H4 weight="bold" className="text-gray-900">{formatNaira(order.total)}</H4>
      </View>
    </View>
  );
};

export default function OrdersScreen() {
  const { orders } = useOrders();

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      <View className="px-4 pt-4 pb-3 bg-gray-50">
        <H3 weight="bold" className="text-gray-900">My Orders</H3>
        {orders.length > 0 && (
          <Caption className="text-gray-400 mt-0.5">{orders.length} {orders.length === 1 ? 'order' : 'orders'}</Caption>
        )}
      </View>

      {orders.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8 gap-2">
          <H4 weight="semibold" className="text-gray-900">No orders yet</H4>
          <BodyText className="text-gray-400 text-center">
            Your completed orders will appear here.
          </BodyText>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16 }}
        >
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
