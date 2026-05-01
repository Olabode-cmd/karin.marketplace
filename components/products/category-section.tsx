import React from 'react';
import { View, FlatList } from 'react-native';
import { useProductsByCategorySection } from '@/hooks/use-products';
import { ProductCard } from '@/components/product-card';
import { ProductCardSkeleton } from '@/components/skeleton';
import { H4 } from '@/components/styled-text';
import { Product } from '@/types';

interface CategorySectionProps {
  slug: string;
  label: string;
  onRefreshRef?: (fn: () => Promise<void>) => void;
}

const CARD_WIDTH = 160;

export const CategorySection: React.FC<CategorySectionProps> = ({ slug, label, onRefreshRef }) => {
  const { data, isLoading, isError, refetch } = useProductsByCategorySection(slug, 10);
  const products = data?.products ?? [];

  React.useEffect(() => {
    onRefreshRef?.(() => refetch().then(() => {}));
  }, [refetch]);

  if (isError || (!isLoading && products.length === 0)) return null;

  return (
    <View className="mb-6">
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
        <FlatList
          horizontal
          data={products}
          keyExtractor={(item) => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
          renderItem={({ item }: { item: Product }) => (
            <View style={{ width: CARD_WIDTH }}>
              <ProductCard product={item} />
            </View>
          )}
        />
      )}
    </View>
  );
};
