import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { H3, BodyText } from '@/components/styled-text';

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-5 pt-6">
        <H3 weight="bold" className="text-gray-900 mb-1">Profile</H3>
        <BodyText className="text-gray-400">Profile coming soon.</BodyText>
      </View>
    </SafeAreaView>
  );
}
