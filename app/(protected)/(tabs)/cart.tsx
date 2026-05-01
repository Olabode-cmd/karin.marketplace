import React from 'react';
import { View, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Delete02Icon, MinusSignIcon, PlusSignIcon } from 'hugeicons-react-native';
import { usePaystack } from 'react-native-paystack-webview';
import { useCart } from '@/hooks/use-cart';
import { useOrders } from '@/hooks/use-orders';
import { authService } from '@/services/auth';
import { Button } from '@/components/button';
import { H3, H4, BodyText, Caption, StyledText } from '@/components/styled-text';
import { formatNaira } from '@/utils/currency';
import { CartItem } from '@/types/cart';
import { APP_CONFIG } from '@/constants/config';

const CartItemRow: React.FC<{
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}> = ({ item, onIncrease, onDecrease, onRemove }) => (
  <View className="flex-row gap-3 py-4 border-b border-gray-100">
    <View className="bg-gray-50 rounded-xl overflow-hidden" style={{ width: 80, height: 80 }}>
      <Image
        source={{ uri: item.thumbnail }}
        style={{ width: 80, height: 80 }}
        contentFit="cover"
        cachePolicy="memory-disk"
      />
    </View>

    <View className="flex-1 gap-1">
      <StyledText variant="caption" weight="medium" className="text-gray-900" numberOfLines={2} style={{ lineHeight: 18 }}>
        {item.title}
      </StyledText>
      <Caption weight="semibold" className="text-primary">
        {formatNaira(item.price)}
      </Caption>

      <View className="flex-row items-center gap-2 mt-1">
        <View className="flex-row items-center bg-gray-100 rounded-lg overflow-hidden">
          <Pressable onPress={onDecrease} className="px-2.5 py-2" hitSlop={4}>
            <MinusSignIcon size={13} color="#374151" />
          </Pressable>
          <StyledText variant="caption" weight="semibold" className="text-gray-900 px-1">
            {item.quantity}
          </StyledText>
          <Pressable onPress={onIncrease} className="px-2.5 py-2" hitSlop={4}>
            <PlusSignIcon size={13} color="#374151" />
          </Pressable>
        </View>
        <Caption weight="medium" className="text-gray-500">
          = {formatNaira(item.price * item.quantity)}
        </Caption>
      </View>
    </View>

    <Pressable onPress={onRemove} hitSlop={8} className="pt-1">
      <Delete02Icon size={18} color="#d1d5db" />
    </Pressable>
  </View>
);

export default function CartScreen() {
  const router = useRouter();
  const { items, cart, updateQuantity, removeItem } = useCart();
  const { placeOrder, isPlacing } = useOrders();
  const { popup } = usePaystack();
  const isEmpty = items.length === 0;

  const handleCheckout = async () => {
    if (!cart || items.length === 0) return;
    const email = await authService.getStoredUsername();

    popup.checkout({
      email: `${email}@karin.app`,
      amount: cart.total,
      onSuccess: async (res) => {
        try {
          await placeOrder(cart, res.transactionRef ?? 'ref');
          router.replace('/(protected)/(tabs)/orders' as any);
        } catch {
          Alert.alert('Error', 'Payment received but order could not be saved.');
        }
      },
      onCancel: () => {
        Alert.alert('Payment cancelled', 'Your payment was not completed.');
      },
      onError: () => {
        Alert.alert('Payment failed', 'Something went wrong. Please try again.');
      },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-4 pt-4 pb-3 border-b border-gray-100">
        <H3 weight="bold" className="text-gray-900">My Cart</H3>
        {!isEmpty && (
          <Caption className="text-gray-400 mt-0.5">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </Caption>
        )}
      </View>

      {isEmpty ? (
        <View className="flex-1 items-center justify-center px-8 gap-3">
          <H4 weight="semibold" className="text-gray-900">Your cart is empty</H4>
          <BodyText className="text-gray-400 text-center">
            Add items from the home screen to get started.
          </BodyText>
          <Button
            variant="primary"
            size="md"
            onPress={() => router.push('/(protected)/(tabs)/home' as any)}
            className="mt-2"
          >
            Browse products
          </Button>
        </View>
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 240 }}
          >
            {items.map((item) => (
              <CartItemRow
                key={item.productId}
                item={item}
                onIncrease={() => updateQuantity(item.productId, item.quantity + 1)}
                onDecrease={() => updateQuantity(item.productId, item.quantity - 1)}
                onRemove={() => removeItem(item.productId)}
              />
            ))}
          </ScrollView>

          <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 pt-4 pb-8">
            <View className="gap-2 mb-4">
              <View className="flex-row justify-between">
                <Caption className="text-gray-400">Subtotal</Caption>
                <Caption weight="medium" className="text-gray-700">{formatNaira(cart?.subtotal ?? 0)}</Caption>
              </View>
              <View className="flex-row justify-between">
                <Caption className="text-gray-400">Tax (8%)</Caption>
                <Caption weight="medium" className="text-gray-700">{formatNaira(cart?.tax ?? 0)}</Caption>
              </View>
              <View className="flex-row justify-between">
                <Caption className="text-gray-400">Shipping</Caption>
                <Caption weight="medium" className="text-gray-700">{formatNaira(APP_CONFIG.SHIPPING_COST)}</Caption>
              </View>
              <View className="h-px bg-gray-100 my-1" />
              <View className="flex-row justify-between">
                <H4 weight="bold" className="text-gray-900">Total</H4>
                <H4 weight="bold" className="text-primary">{formatNaira(cart?.total ?? 0)}</H4>
              </View>
            </View>

            <Button
              variant="primary"
              size="md"
              fullWidth
              haptic
              loading={isPlacing}
              onPress={handleCheckout}
            >
              Pay {formatNaira(cart?.total ?? 0)}
            </Button>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
