import React from 'react';
import { View, Alert, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Logout01Icon, Mail01Icon, UserIcon, CallIcon } from 'hugeicons-react-native';
import { authService } from '@/services/auth';
import { QUERY_KEYS } from '@/constants/config';
import { H3, H4, Caption, BodyText, StyledText } from '@/components/styled-text';
import { Button } from '@/components/button';

const InfoRow: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <View className="flex-row items-center gap-3 py-3.5 border-b border-gray-100">
    <View className="w-9 h-9 bg-gray-50 rounded-xl items-center justify-center">
      {icon}
    </View>
    <View className="flex-1">
      <Caption className="text-gray-400">{label}</Caption>
      <StyledText variant="caption" weight="medium" className="text-gray-900 mt-0.5">
        {value}
      </StyledText>
    </View>
  </View>
);

export default function ProfileScreen() {
  const router = useRouter();

  const { data: user } = useQuery({
    queryKey: [QUERY_KEYS.USER],
    queryFn: authService.getCurrentUser,
    staleTime: 10 * 60 * 1000,
  });

  const handleLogout = () => {
    Alert.alert(
      'Log out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: async () => {
            await authService.logout();
            router.replace('/onboarding');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="px-4 pt-4 pb-3">
        <H3 weight="bold" className="text-gray-900">Profile</H3>
      </View>

      {user ? (
        <>
          {/* Avatar + name */}
          <View className="items-center py-6 border-b border-gray-100">
            <View className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 mb-3">
              <Image
                source={{ uri: user.image }}
                style={{ width: 80, height: 80 }}
                contentFit="cover"
                cachePolicy="memory-disk"
              />
            </View>
            <H4 weight="bold" className="text-gray-900">
              {user.firstName} {user.lastName}
            </H4>
            <Caption className="text-gray-400 mt-0.5">@{user.username}</Caption>
          </View>

          {/* Info rows */}
          <View className="px-4 mt-2">
            <InfoRow
              icon={<UserIcon size={16} color="#6b7280" />}
              label="Full name"
              value={`${user.firstName} ${user.lastName}`}
            />
            <InfoRow
              icon={<Mail01Icon size={16} color="#6b7280" />}
              label="Email"
              value={user.email}
            />
            {user.phone && (
              <InfoRow
                icon={<CallIcon size={16} color="#6b7280" />}
                label="Phone"
                value={user.phone}
              />
            )}
          </View>
        </>
      ) : (
        <View className="flex-1 items-center justify-center">
          <BodyText className="text-gray-400">Loading profile...</BodyText>
        </View>
      )}

      {/* Logout */}
      <View className="absolute bottom-0 left-0 right-0 px-4 pb-10 pt-4 bg-white border-t border-gray-100">
        <Button
          variant="danger"
          size="md"
          fullWidth
          haptic
          onPress={handleLogout}
        >
          Log out
        </Button>
      </View>
    </SafeAreaView>
  );
}
