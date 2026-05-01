import React, { useEffect, useState } from "react";
import { View, Image } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as WebBrowser from "expo-web-browser";
import * as SecureStore from "expo-secure-store";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { H2, BodyText, StyledText } from "@/components/styled-text";
import { STORAGE_KEYS } from "@/constants/config";

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [hasCheckedToken, setHasCheckedToken] = useState(false);

  useEffect(() => {
    if (!hasCheckedToken) checkToken();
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

  return (
    <View
      className="flex-1 bg-white px-5"
      style={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}
    >
      <StatusBar style="dark" />

      <View className="items-center mb-5">
        <Logo size="lg" mode="dark" />
      </View>

      <View
        className="flex-row gap-2 mt-6"
        style={{ flex: 1, maxHeight: 420, minHeight: 220 }}
      >
        <View className="flex-1 rounded-2xl overflow-hidden">
          <Image
            source={require("@/assets/images/onboarding2.jpg")}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
        <View className="flex-1 rounded-2xl overflow-hidden">
          <Image
            source={require("@/assets/images/onboarding3.jpg")}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
      </View>

      <View className="gap-3 mt-8">
        <H2 weight="bold" className="text-gray-900">
          Karin Marketplace sells the finest quality products.
        </H2>
        <BodyText className="text-gray-500 mb-4">
          Top-notch products at unbeatable prices, delivered to your door.
        </BodyText>

        <Button
          variant="primary"
          size="md"
          fullWidth
          haptic
          onPress={() => router.push("/(auth)/login")}
        >
          Login to your account
        </Button>

        <Button
          variant="outline"
          size="md"
          fullWidth
          haptic
          onPress={() => router.push("/(auth)/register")}
        >
          Create account
        </Button>

        <StyledText variant="label" className="text-gray-400 text-center mt-1">
          By continuing, you agree to our{" "}
          <StyledText
            variant="label"
            className="text-gray-900 underline"
            onPress={() => openLink("https://example.com/terms")}
          >
            Terms of Service
          </StyledText>{" "}
          and{" "}
          <StyledText
            variant="label"
            className="text-gray-900 underline"
            onPress={() => openLink("https://example.com/privacy")}
          >
            Privacy Policy
          </StyledText>
          .
        </StyledText>
      </View>
    </View>
  );
}
