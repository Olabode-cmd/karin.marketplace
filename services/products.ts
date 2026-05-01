import apiClient from './api';
import { Product, ProductsResponse, ProductFilters } from '@/types';
import { ProductCategory } from '@/types/product';

export const productsService = {
  getProducts: async (filters?: ProductFilters): Promise<ProductsResponse> => {
    const params = new URLSearchParams();
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.skip) params.append('skip', filters.skip.toString());
    const query = params.toString();
    const { data } = await apiClient.get<ProductsResponse>(
      `/products${query ? `?${query}` : ''}`
    );
    return data;
  },

  getProductById: async (id: number): Promise<Product> => {
    const { data } = await apiClient.get<Product>(`/products/${id}`);
    return data;
  },

  searchProducts: async (query: string, filters?: ProductFilters): Promise<ProductsResponse> => {
    const params = new URLSearchParams({ q: query });
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.skip) params.append('skip', filters.skip.toString());
    const { data } = await apiClient.get<ProductsResponse>(
      `/products/search?${params.toString()}`
    );
    return data;
  },

  getCategories: async (): Promise<ProductCategory[]> => {
    const { data } = await apiClient.get<ProductCategory[]>('/products/categories');
    return data;
  },

  getProductsByCategory: async (category: string, filters?: ProductFilters): Promise<ProductsResponse> => {
    const params = new URLSearchParams();
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.skip !== undefined && filters.skip > 0) params.append('skip', filters.skip.toString());
    const query = params.toString();
    const url = `/products/category/${category}${query ? `?${query}` : ''}`;
    const { data } = await apiClient.get<ProductsResponse>(url);
    return data;
  },
};
