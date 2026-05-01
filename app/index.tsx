import React from 'react';
import { View, Text, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '@/components/button';

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 justify-between py-8">
        <View className="flex-1 justify-center items-center">
          <Image
            source={require('@/assets/images/karin-no-bg.png')}
            className="w-48 h-48 mb-8"
            resizeMode="contain"
          />
          
          <Text className="text-4xl font-bold text-gray-900 text-center mb-4">
            Welcome to Karin
          </Text>
          
          <Text className="text-lg text-gray-600 text-center px-4">
            Discover amazing products and shop with ease. Your one-stop marketplace for everything you need.
          </Text>
        </View>

        <View className="gap-4">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={() => router.push('/(auth)/login')}
          >
            Login to your account
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            fullWidth
            onPress={() => router.push('/(auth)/register')}
          >
            Create account
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}
