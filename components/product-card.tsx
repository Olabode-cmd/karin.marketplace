import React from 'react';
import { View, Pressable, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { StarIcon, ShoppingCart01Icon, Tick01Icon } from 'hugeicons-react-native';
import { StyledText, Caption } from '@/components/styled-text';
import { formatPrice } from '@/utils/currency';
import { Product } from '@/types';
import { useCart } from '@/hooks/use-cart';

interface ProductCardProps {
  product: Product;
  style?: ViewStyle;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, style }) => {
  const router = useRouter();
  const { addToCart, isInCart, isAdding } = useCart();
  const inCart = isInCart(product.id);
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  return (
    <Pressable
      onPress={() => router.push(`/(protected)/product/${product.id}` as any)}
      className="bg-white rounded-2xl overflow-hidden"
      style={({ pressed }) => [{ opacity: pressed ? 0.92 : 1, flex: 1 }, style]}
    >
      <View className="bg-gray-50" style={{ aspectRatio: 1 }}>
        <Image
          source={{ uri: product.thumbnail }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={200}
          cachePolicy="memory-disk"
        />
        {product.discountPercentage >= 5 && (
          <View className="absolute top-2 left-2 bg-primary px-2 py-0.5 rounded-full">
            <StyledText variant="label" weight="bold" className="text-white">
              -{Math.round(product.discountPercentage)}%
            </StyledText>
          </View>
        )}
      </View>

      <View className="p-3 gap-1">
        <Caption className="text-gray-400 capitalize" numberOfLines={1}>
          {product.category}
        </Caption>
        <StyledText
          variant="caption"
          weight="medium"
          className="text-gray-900"
          numberOfLines={2}
          style={{ lineHeight: 18 }}
        >
          {product.title}
        </StyledText>

        <View className="flex-row items-center gap-1 mt-0.5">
          <StarIcon size={11} color="#f59e0b" />
          <StyledText variant="label" weight="medium" className="text-gray-500">
            {product.rating.toFixed(1)}
          </StyledText>
        </View>

        <View className="flex-row items-center justify-between mt-1">
          <View>
            <StyledText variant="caption" weight="bold" className="text-gray-900">
              {formatPrice(discountedPrice)}
            </StyledText>
            {product.discountPercentage >= 5 && (
              <StyledText
                variant="label"
                className="text-gray-400"
                style={{ textDecorationLine: 'line-through' }}
              >
                {formatPrice(product.price)}
              </StyledText>
            )}
          </View>
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              addToCart(product);
            }}
            disabled={isAdding}
            className={`p-2 rounded-xl ${inCart ? 'bg-primary' : 'bg-gray-100'}`}
            hitSlop={4}
          >
            {inCart
              ? <Tick01Icon size={15} color="#ffffff" />
              : <ShoppingCart01Icon size={15} color="#374151" />
            }
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};
