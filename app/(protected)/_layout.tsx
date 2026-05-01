import { useEffect, useState } from 'react';
import { Stack, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { authService } from '@/services/auth';

export default function ProtectedLayout() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const verify = async () => {
      try {
        // Verifies token with the API. Interceptor silently refreshes on 401.
        await authService.getCurrentUser();
        setReady(true);
      } catch {
        await authService.logout();
        router.replace('/(auth)/login');
      } finally {
        SplashScreen.hideAsync();
      }
    };

    verify();
  }, []);

  if (!ready) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="product/[id]" />
      <Stack.Screen name="checkout" />
      <Stack.Screen name="confirmation" />
    </Stack>
  );
}
