import React from 'react';
import { View, ScrollView } from 'react-native';
import { useProductsByCategorySection } from '@/hooks/use-products';
import { ProductCard } from '@/components/product-card';
import { ProductCardSkeleton } from '@/components/skeleton';
import { H4, Caption } from '@/components/styled-text';
import { Product } from '@/types';

interface CategorySectionProps {
  slug: string;
  label: string;
  onRefreshRef?: (fn: () => Promise<void>) => void;
  onEmpty?: () => void;
}

const CARD_WIDTH = 160;
const CARD_HEIGHT = 290;
const SECTION_HEIGHT = CARD_HEIGHT + 48;

export const CategorySection: React.FC<CategorySectionProps> = ({ slug, label, onRefreshRef, onEmpty }) => {
  const { data, isLoading, isError, refetch } = useProductsByCategorySection(slug, 10);
  const products = data?.products ?? [];

  React.useEffect(() => {
    onRefreshRef?.(() => refetch().then(() => {}));
  }, [refetch]);

  React.useEffect(() => {
    if (!isLoading && (isError || products.length === 0)) {
      onEmpty?.();
    }
  }, [isLoading, isError, products.length]);

  if (isError || (!isLoading && products.length === 0)) {
    return (
      <View className="mb-6" style={{ height: SECTION_HEIGHT }}>
        <View className="px-4 mb-3">
          <H4 weight="semibold" className="text-gray-900">{label}</H4>
        </View>
        <View className="flex-1 items-center justify-center">
          <Caption className="text-gray-400 text-center">
            No products available in this category.
          </Caption>
        </View>
      </View>
    );
  }

  return (
    <View className="mb-6" style={{ height: SECTION_HEIGHT }}>
      <View className="px-4 mb-3">
        <H4 weight="semibold" className="text-gray-900">{label}</H4>
      </View>

      {isLoading ? (
        <View className="flex-row pl-4" style={{ gap: 12 }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} horizontal />
          ))}
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        >
          {products.map((item: Product) => (
            <View key={item.id} style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}>
              <ProductCard product={item} />
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
};
