import React from 'react';
import { View, FlatList, Pressable } from 'react-native';
import { useSearchProducts } from '@/hooks/use-products';
import { ProductCard } from '@/components/product-card';
import { Caption, H4, BodyText } from '@/components/styled-text';
import { Product } from '@/types';

interface SearchResultsProps {
  query: string;
}

export const SearchResults: React.FC<SearchResultsProps> = ({ query }) => {
  const { data, isLoading, isError, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useSearchProducts(query);

  const products = data?.pages.flatMap((p) => p.products) ?? [];

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center py-12">
        <Caption className="text-gray-400">Searching...</Caption>
      </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 items-center justify-center py-12 px-8">
        <BodyText className="text-gray-400 text-center">
          Something went wrong. Try again.
        </BodyText>
      </View>
    );
  }

  if (products.length === 0) {
    return (
      <View className="flex-1 items-center justify-center py-12 px-8">
        <H4 weight="semibold" className="text-gray-900 mb-1">No results</H4>
        <BodyText className="text-gray-400 text-center">
          No products found for "{query}".
        </BodyText>
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 24 }}
      columnWrapperStyle={{ paddingHorizontal: 16, gap: 12, marginBottom: 12 }}
      ListFooterComponent={
        hasNextPage ? (
          <Pressable
            onPress={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="mx-4 mb-6 py-4 bg-white border border-gray-200 rounded-2xl items-center"
          >
            <Caption
              weight="semibold"
              className={isFetchingNextPage ? 'text-gray-300' : 'text-gray-700'}
            >
              {isFetchingNextPage ? 'Loading...' : 'Load more'}
            </Caption>
          </Pressable>
        ) : (
          <View style={{ height: 24 }} />
        )
      }
      renderItem={({ item }: { item: Product }) => (
        <View style={{ flex: 1 }}>
          <ProductCard product={item} />
        </View>
      )}
    />
  );
};
