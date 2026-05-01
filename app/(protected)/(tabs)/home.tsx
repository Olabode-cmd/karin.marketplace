import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  TextInput,
  Pressable,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search01Icon, Cancel01Icon } from 'hugeicons-react-native';
import { CategorySection } from '@/components/products/category-section';
import { SearchResults } from '@/components/products/search-results';
import { HOME_CATEGORIES } from '@/constants/home-categories';
import { Logo } from '@/components/logo';
import { BodyText, H4 } from '@/components/styled-text';
import { useDebounce } from '@/hooks/use-debounce';

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [emptyCount, setEmptyCount] = useState(0);
  const refetchers = useRef<Array<() => Promise<void>>>([]);

  const debouncedSearch = useDebounce(search, 400);
  const isSearching = debouncedSearch.trim().length > 0;
  const allEmpty = emptyCount === HOME_CATEGORIES.length;

  const onRefresh = useCallback(async () => {
    setEmptyCount(0);
    setRefreshing(true);
    await Promise.all(refetchers.current.map((fn) => fn()));
    setRefreshing(false);
  }, []);

  const handleEmpty = useCallback(() => {
    setEmptyCount((c) => c + 1);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      <View className="px-4 pt-4 pb-3 bg-gray-50">
        <View className="flex-row items-center justify-between mb-4">
          <Logo size="md" mode="dark" />
        </View>

        <View className="flex-row items-center bg-white rounded-xl px-3 gap-2 border border-gray-100">
          <Search01Icon size={18} color="#9ca3af" />
          <TextInput
            className="flex-1 py-3.5 text-gray-900"
            style={{ fontFamily: 'Manrope_400Regular', fontSize: 14 }}
            placeholder="Search products..."
            placeholderTextColor="#9ca3af"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            autoCorrect={false}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')} hitSlop={8}>
              <Cancel01Icon size={16} color="#9ca3af" />
            </Pressable>
          )}
        </View>
      </View>

      {/* Content */}
      {isSearching ? (
        <SearchResults query={debouncedSearch} />
      ) : allEmpty ? (
        <View className="flex-1 items-center justify-center px-8 gap-2">
          <H4 weight="semibold" className="text-gray-900">No products available</H4>
          <BodyText className="text-gray-400 text-center">
            Pull down to refresh or check back later.
          </BodyText>
        </View>
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 8, paddingBottom: 32 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#639922" />
          }
        >
          {HOME_CATEGORIES.map(({ slug, label }, i) => (
            <CategorySection
              key={slug}
              slug={slug}
              label={label}
              onRefreshRef={(fn) => { refetchers.current[i] = fn; }}
              onEmpty={handleEmpty}
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
