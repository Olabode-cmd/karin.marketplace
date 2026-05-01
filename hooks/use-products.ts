import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { productsService } from '@/services/products';
import { ProductFilters } from '@/types';
import { QUERY_KEYS } from '@/constants/config';

const PRODUCTS_PER_PAGE = 20;

export const useProducts = (filters?: Omit<ProductFilters, 'skip'>) => {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, filters],
    queryFn: ({ pageParam = 0 }) =>
      productsService.getProducts({
        ...filters,
        limit: PRODUCTS_PER_PAGE,
        skip: pageParam,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const fetched = allPages.length * PRODUCTS_PER_PAGE;
      return fetched < lastPage.total ? fetched : undefined;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useProduct = (id: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCT, id],
    queryFn: () => productsService.getProductById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useSearchProducts = (query: string, filters?: Omit<ProductFilters, 'search'>) => {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, 'search', query, filters],
    queryFn: ({ pageParam = 0 }) =>
      productsService.searchProducts(query, {
        ...filters,
        limit: PRODUCTS_PER_PAGE,
        skip: pageParam,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const fetched = allPages.length * PRODUCTS_PER_PAGE;
      return fetched < lastPage.total ? fetched : undefined;
    },
    enabled: query.trim().length > 0,
    staleTime: 2 * 60 * 1000,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES],
    queryFn: productsService.getCategories,
    staleTime: 30 * 60 * 1000,
  });
};

export const useProductsByCategorySection = (category: string, limit = 10) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, 'section', category, limit],
    queryFn: () => productsService.getProductsByCategory(category, { limit }),
    enabled: !!category,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useProductsByCategory = (category: string, filters?: Omit<ProductFilters, 'category'>) => {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, 'category', category, filters],
    queryFn: ({ pageParam = 0 }) =>
      productsService.getProductsByCategory(category, {
        ...filters,
        limit: PRODUCTS_PER_PAGE,
        skip: pageParam,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const fetched = allPages.length * PRODUCTS_PER_PAGE;
      return fetched < lastPage.total ? fetched : undefined;
    },
    enabled: !!category,
    staleTime: 5 * 60 * 1000,
  });
};
