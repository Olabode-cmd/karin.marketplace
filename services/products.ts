import apiClient from './api';
import { Product, ProductsResponse, ProductFilters } from '@/types';

export const productsService = {
  getProducts: async (filters?: ProductFilters): Promise<ProductsResponse> => {
    const params = new URLSearchParams();
    
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.skip) params.append('skip', filters.skip.toString());

    const { data } = await apiClient.get<ProductsResponse>(
      `/products?${params.toString()}`
    );
    
    return data;
  },

  getProductById: async (id: number): Promise<Product> => {
    const { data } = await apiClient.get<Product>(`/products/${id}`);
    return data;
  },

  searchProducts: async (query: string, limit = 20): Promise<ProductsResponse> => {
    const { data } = await apiClient.get<ProductsResponse>(
      `/products/search?q=${encodeURIComponent(query)}&limit=${limit}`
    );
    return data;
  },

  getCategories: async (): Promise<string[]> => {
    const { data } = await apiClient.get<string[]>('/products/categories');
    return data;
  },

  getProductsByCategory: async (category: string, limit = 20): Promise<ProductsResponse> => {
    const { data } = await apiClient.get<ProductsResponse>(
      `/products/category/${category}?limit=${limit}`
    );
    return data;
  },
};
