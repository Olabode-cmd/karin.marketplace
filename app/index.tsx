import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { authService } from '@/services/auth';

export default function RootIndex() {
  const router = useRouter();

  useEffect(() => {
    authService.getCurrentUser()
      .then(() => router.replace('/(protected)/(tabs)/home' as any))
      .catch(() => router.replace('/onboarding'));
  }, []);

  return null;
}
