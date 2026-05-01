import React, { useEffect, useState } from "react";
import { View, Text, Image, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as WebBrowser from "expo-web-browser";
import * as SecureStore from "expo-secure-store";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { STORAGE_KEYS } from "@/constants/config";

export default function OnboardingScreen() {
  const router = useRouter();
  const [hasCheckedToken, setHasCheckedToken] = useState(false);

  // Animation values
  const logoOpacity = useSharedValue(0);
  const logoY = useSharedValue(-12);
  const headingOpacity = useSharedValue(0);
  const headingY = useSharedValue(20);
  const sheetOpacity = useSharedValue(0);
  const sheetY = useSharedValue(40);

  useEffect(() => {
    // Staggered entrance
    logoOpacity.value = withDelay(
      100,
      withTiming(1, { duration: 500, easing: Easing.out(Easing.ease) }),
    );
    logoY.value = withDelay(
      100,
      withTiming(0, { duration: 500, easing: Easing.out(Easing.ease) }),
    );

    headingOpacity.value = withDelay(
      280,
      withTiming(1, { duration: 600, easing: Easing.out(Easing.ease) }),
    );
    headingY.value = withDelay(
      280,
      withTiming(0, { duration: 600, easing: Easing.out(Easing.ease) }),
    );

    sheetOpacity.value = withDelay(
      480,
      withTiming(1, { duration: 500, easing: Easing.out(Easing.ease) }),
    );
    sheetY.value = withDelay(
      480,
      withTiming(0, { duration: 500, easing: Easing.out(Easing.ease) }),
    );
  }, []);

  useEffect(() => {
    if (!hasCheckedToken) {
      checkToken();
    }
  }, [hasCheckedToken]);

  const checkToken = async () => {
    const token = await SecureStore.getItemAsync(STORAGE_KEYS.AUTH_TOKEN);
    if (token) {
      // router.replace("/(protected)/(tabs)");
    }
    setHasCheckedToken(true);
  };

  const openLink = async (url: string) => {
    await WebBrowser.openBrowserAsync(url);
  };

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ translateY: logoY.value }],
  }));

  const headingStyle = useAnimatedStyle(() => ({
    opacity: headingOpacity.value,
    transform: [{ translateY: headingY.value }],
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    opacity: sheetOpacity.value,
    transform: [{ translateY: sheetY.value }],
  }));

  return (
    <View className="flex-1 bg-primary">
      <StatusBar style="light" />

      {/* Logo */}
      <Animated.View style={logoStyle} className="mt-20 px-6">
        <Logo size="md" mode="light" />
      </Animated.View>

      {/* Hero heading */}
      <Animated.View
        style={headingStyle}
        className="flex-1 justify-center px-6"
      >
        <Text
          className="text-white font-bold leading-tight"
          style={{ fontSize: 44, lineHeight: 52 }}
        >
          Discover{"\n"}amazing{"\n"}products.
        </Text>
        <Text className="text-gray-400 mt-4 text-base leading-relaxed">
          Your one-stop marketplace{"\n"}for everything you need.
        </Text>
      </Animated.View>

      {/* Bottom sheet */}
      <Animated.View
        style={sheetStyle}
        className="bg-white rounded-t-3xl px-6 pt-10 pb-12"
      >
        <View className="gap-3 mb-8">
          <Button
            variant="primary"
            size="md"
            fullWidth
            // haptic
            onPress={() => router.push("/(auth)/login")}
          >
            Login to your account
          </Button>

          <Button
            variant="outline"
            size="md"
            fullWidth
            // haptic
            onPress={() => router.push("/(auth)/register")}
          >
            Create account
          </Button>
        </View>

        <Text className="text-xs text-gray-400 text-center leading-5">
          By continuing, you confirm that you have read and agree to our{" "}
          <Text
            className="text-gray-900 underline"
            onPress={() => openLink("https://example.com/terms")}
          >
            Terms of Service
          </Text>{" "}
          and{" "}
          <Text
            className="text-gray-900 underline"
            onPress={() => openLink("https://example.com/privacy")}
          >
            Privacy Policy
          </Text>
          .
        </Text>
      </Animated.View>
    </View>
  );
}
