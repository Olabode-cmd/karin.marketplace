import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  FlatList,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { ArrowLeft01Icon, StarIcon, MinusSignIcon, PlusSignIcon } from 'hugeicons-react-native';
import { useProduct } from '@/hooks/use-products';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/button';
import { Skeleton } from '@/components/skeleton';
import { H3, H4, BodyText, Caption, StyledText, Label } from '@/components/styled-text';
import { formatPrice } from '@/utils/currency';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading, isError } = useProduct(Number(id));
  const { addToCart, removeItem, isInCart, isAdding } = useCart();

  const inCart = product ? isInCart(product.id) : false;
  const discountedPrice = product
    ? product.price * (1 - product.discountPercentage / 100)
    : 0;

  const handleCartAction = () => {
    if (!product) return;
    if (inCart) removeItem(product.id);
    else addToCart(product, quantity);
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-white" edges={['top']}>
        <View className="px-4 pt-2 pb-4">
          <Skeleton height={44} width={44} radius={12} />
        </View>
        <Skeleton height={width} radius={0} />
        <View className="px-4 pt-5 gap-3">
          <Skeleton height={14} width="40%" />
          <Skeleton height={28} width="80%" />
          <Skeleton height={20} width="30%" />
          <Skeleton height={14} width="100%" />
          <Skeleton height={14} width="90%" />
          <Skeleton height={14} width="70%" />
        </View>
      </SafeAreaView>
    );
  }

  if (isError || !product) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center px-8" edges={['top']}>
        <H4 weight="semibold" className="text-gray-900 mb-2">Product not found</H4>
        <BodyText className="text-gray-400 text-center mb-6">
          This product could not be loaded.
        </BodyText>
        <Button variant="outline" size="sm" onPress={() => router.back()}>Go back</Button>
      </SafeAreaView>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} bounces>

        {/* Image carousel */}
        <View>
          <FlatList
            data={images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            onMomentumScrollEnd={(e) => {
              setActiveImage(Math.round(e.nativeEvent.contentOffset.x / width));
            }}
            renderItem={({ item }) => (
              <Image
                source={{ uri: item }}
                style={{ width, height: width }}
                contentFit="cover"
                cachePolicy="memory-disk"
              />
            )}
          />

          {/* Back button */}
          <Pressable
            onPress={() => router.back()}
            className="absolute top-4 left-4 bg-white/90 p-2.5 rounded-xl"
            hitSlop={8}
          >
            <ArrowLeft01Icon size={20} color="#111827" />
          </Pressable>

          {/* Discount badge */}
          {product.discountPercentage >= 5 && (
            <View className="absolute top-4 right-4 bg-primary px-3 py-1 rounded-full">
              <Label weight="bold" className="text-white">
                -{Math.round(product.discountPercentage)}%
              </Label>
            </View>
          )}

          {/* Dot indicators */}
          {images.length > 1 && (
            <View className="flex-row justify-center gap-1.5 py-3">
              {images.map((_, i) => (
                <View
                  key={i}
                  className={`rounded-full ${activeImage === i ? 'bg-primary' : 'bg-gray-300'}`}
                  style={{ width: activeImage === i ? 16 : 6, height: 6 }}
                />
              ))}
            </View>
          )}
        </View>

        {/* Info */}
        <View className="px-4 pt-4 pb-32">
          <Caption className="text-gray-400 capitalize mb-1">{product.category}</Caption>

          <H3 weight="bold" className="text-gray-900 mb-3">{product.title}</H3>

          {/* Rating + stock */}
          <View className="flex-row items-center gap-4 mb-4">
            <View className="flex-row items-center gap-1">
              <StarIcon size={14} color="#f59e0b" />
              <StyledText variant="caption" weight="semibold" className="text-gray-700">
                {product.rating.toFixed(1)}
              </StyledText>
              <Caption className="text-gray-400">
                ({product.reviews?.length ?? 0} reviews)
              </Caption>
            </View>
            <View className={`px-2 py-0.5 rounded-full ${product.stock > 0 ? 'bg-primary/10' : 'bg-red-50'}`}>
              <Label weight="medium" className={product.stock > 0 ? 'text-primary' : 'text-red-500'}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </Label>
            </View>
          </View>

          {/* Price */}
          <View className="flex-row items-baseline gap-2 mb-4">
            <H3 weight="bold" className="text-gray-900">
              {formatPrice(discountedPrice)}
            </H3>
            {product.discountPercentage >= 5 && (
              <BodyText
                className="text-gray-400"
                style={{ textDecorationLine: 'line-through' }}
              >
                {formatPrice(product.price)}
              </BodyText>
            )}
          </View>

          {/* Description */}
          <BodyText className="text-gray-600 leading-6 mb-6">
            {product.description}
          </BodyText>

          {/* Shipping & warranty */}
          <View className="bg-gray-50 rounded-2xl p-4 gap-2 mb-6">
            <View className="flex-row justify-between">
              <Caption className="text-gray-400">Shipping</Caption>
              <Caption weight="medium" className="text-gray-700">{product.shippingInformation}</Caption>
            </View>
            <View className="flex-row justify-between">
              <Caption className="text-gray-400">Warranty</Caption>
              <Caption weight="medium" className="text-gray-700">{product.warrantyInformation}</Caption>
            </View>
            <View className="flex-row justify-between">
              <Caption className="text-gray-400">Returns</Caption>
              <Caption weight="medium" className="text-gray-700">{product.returnPolicy}</Caption>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky bottom bar */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 pt-3 pb-8"
      >
        <View className="flex-row items-center gap-3">
          {/* Quantity selector */}
          <View className="flex-row items-center bg-gray-100 rounded-xl overflow-hidden">
            <Pressable
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-3 py-3"
              hitSlop={4}
            >
              <MinusSignIcon size={16} color="#374151" />
            </Pressable>
            <StyledText variant="caption" weight="semibold" className="text-gray-900 px-2">
              {quantity}
            </StyledText>
            <Pressable
              onPress={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              className="px-3 py-3"
              hitSlop={4}
            >
              <PlusSignIcon size={16} color="#374151" />
            </Pressable>
          </View>

          {/* Add to cart */}
          <View className="flex-1">
            <Button
              variant={inCart ? 'danger-outline' : 'primary'}
              size="md"
              fullWidth
              haptic
              loading={isAdding}
              disabled={product.stock === 0}
              onPress={handleCartAction}
            >
              {inCart ? 'Remove from cart' : 'Add to cart'}
            </Button>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
