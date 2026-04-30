import apiClient from './api';
import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '@/constants/config';
import { AuthResponse, LoginCredentials, User } from '@/types';

const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  REFRESH: '/auth/refresh',
  ME: '/auth/me',
} as const;

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>(AUTH_ENDPOINTS.LOGIN, {
      ...credentials,
      expiresInMins: 30,
    });
    
    await SecureStore.setItemAsync(STORAGE_KEYS.AUTH_TOKEN, data.accessToken);
    await SecureStore.setItemAsync(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken);
    
    return data;
  },

  refreshToken: async (): Promise<string> => {
    const refreshToken = await SecureStore.getItemAsync(STORAGE_KEYS.REFRESH_TOKEN);
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const { data } = await apiClient.post<{ accessToken: string; refreshToken: string }>(
      AUTH_ENDPOINTS.REFRESH,
      { refreshToken, expiresInMins: 30 }
    );

    await SecureStore.setItemAsync(STORAGE_KEYS.AUTH_TOKEN, data.accessToken);
    await SecureStore.setItemAsync(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken);

    return data.accessToken;
  },

  getCurrentUser: async (): Promise<User> => {
    const { data } = await apiClient.get<User>(AUTH_ENDPOINTS.ME);
    return data;
  },

  logout: async (): Promise<void> => {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.AUTH_TOKEN);
    await SecureStore.deleteItemAsync(STORAGE_KEYS.REFRESH_TOKEN);
  },

  getStoredToken: async (): Promise<string | null> => {
    return await SecureStore.getItemAsync(STORAGE_KEYS.AUTH_TOKEN);
  },
};
