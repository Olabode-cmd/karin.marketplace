import apiClient from './api';
import { Product, ProductsResponse, ProductFilters } from '@/types';

const PRODUCT_ENDPOINTS = {
  PRODUCTS: '/products',
  PRODUCT_BY_ID: (id: number) => `/products/${id}`,
  SEARCH: '/products/search',
  CATEGORIES: '/products/categories',
  BY_CATEGORY: (category: string) => `/products/category/${category}`,
} as const;

export const productsService = {
  getProducts: async (filters?: ProductFilters): Promise<ProductsResponse> => {
    const params = new URLSearchParams();
    
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.skip) params.append('skip', filters.skip.toString());

    const { data } = await apiClient.get<ProductsResponse>(
      `${PRODUCT_ENDPOINTS.PRODUCTS}?${params.toString()}`
    );
    
    return data;
  },

  getProductById: async (id: number): Promise<Product> => {
    const { data } = await apiClient.get<Product>(PRODUCT_ENDPOINTS.PRODUCT_BY_ID(id));
    return data;
  },

  searchProducts: async (query: string, limit = 20): Promise<ProductsResponse> => {
    const { data } = await apiClient.get<ProductsResponse>(
      `${PRODUCT_ENDPOINTS.SEARCH}?q=${encodeURIComponent(query)}&limit=${limit}`
    );
    return data;
  },

  getCategories: async (): Promise<string[]> => {
    const { data } = await apiClient.get<string[]>(PRODUCT_ENDPOINTS.CATEGORIES);
    return data;
  },

  getProductsByCategory: async (category: string, limit = 20): Promise<ProductsResponse> => {
    const { data } = await apiClient.get<ProductsResponse>(
      `${PRODUCT_ENDPOINTS.BY_CATEGORY(category)}?limit=${limit}`
    );
    return data;
  },
};
