import { useEffect, useState } from 'react';
import { Stack, useRouter } from 'expo-router';
import { authService } from '@/services/auth';

export default function ProtectedLayout() {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    authService.getStoredToken().then((token) => {
      if (!token) {
        router.replace('/(auth)/login');
      }
      setChecked(true);
    });
  }, []);

  if (!checked) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="product/[id]" />
      <Stack.Screen name="checkout" />
      <Stack.Screen name="confirmation" />
    </Stack>
  );
}
