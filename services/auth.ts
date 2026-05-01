import apiClient from './api';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/constants/config';
import { AuthResponse, LoginCredentials, User } from '@/types';

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', {
      ...credentials,
      expiresInMins: 30,
    });

    await SecureStore.setItemAsync(STORAGE_KEYS.AUTH_TOKEN, data.accessToken);
    await SecureStore.setItemAsync(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken);
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, data.username);

    return data;
  },

  refreshToken: async (): Promise<string> => {
    const refreshToken = await SecureStore.getItemAsync(STORAGE_KEYS.REFRESH_TOKEN);
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const { data } = await apiClient.post<{ accessToken: string; refreshToken: string }>(
      '/auth/refresh',
      { refreshToken, expiresInMins: 30 }
    );

    await SecureStore.setItemAsync(STORAGE_KEYS.AUTH_TOKEN, data.accessToken);
    await SecureStore.setItemAsync(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken);

    return data.accessToken;
  },

  getCurrentUser: async (): Promise<User> => {
    const { data } = await apiClient.get<User>('/auth/me');
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, data.username);
    return data;
  },

  logout: async (): Promise<void> => {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.AUTH_TOKEN);
    await SecureStore.deleteItemAsync(STORAGE_KEYS.REFRESH_TOKEN);
    await AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA);
  },

  getStoredToken: async (): Promise<string | null> => {
    return await SecureStore.getItemAsync(STORAGE_KEYS.AUTH_TOKEN);
  },

  getStoredUsername: async (): Promise<string | null> => {
    return await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
  },
};
