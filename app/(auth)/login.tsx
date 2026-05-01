import React from 'react';
import { View, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { Logo } from '@/components/logo';
import { Input, PasswordInput } from '@/components/input';
import { Button } from '@/components/button';
import { H2, BodyText, StyledText, Caption } from '@/components/styled-text';
import { loginSchema, LoginFormData } from '@/utils/validation';
import { authService } from '@/services/auth';

export default function LoginScreen() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
  });

  const hasErrors = Object.keys(errors).length > 0;

  const onSubmit = async (data: LoginFormData) => {
    try {
      await authService.login(data);
      router.replace('/(protected)/(tabs)');
    } catch {
      Toast.show({
        type: 'error',
        text1: 'Login failed',
        text2: 'Invalid username or password.',
      });
    }
  };

  const handlePress = () => {
    const values = getValues();
    const isEmpty = !values.username?.trim() || !values.password?.trim();
    if (isEmpty) {
      Toast.show({ type: 'error', text1: 'Fields required', text2: 'Please fill in all fields.' });
      return;
    }
    handleSubmit(onSubmit)();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-5 pt-8 pb-10"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Logo size="md" mode="dark" />

          <View className="mt-10 mb-8">
            <H2 weight="bold" className="text-gray-900 mb-2">
              Welcome back
            </H2>
            <BodyText className="text-gray-500">
              Sign in to your account to continue.
            </BodyText>
          </View>

          <View className="gap-4">
            <Controller
              control={control}
              name="username"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Username"
                  placeholder="Enter your username"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.username?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <PasswordInput
                  label="Password"
                  placeholder="Your password"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                />
              )}
            />
          </View>

          <View className="mt-8 gap-4">
            <Button
              variant="primary"
              size="md"
              fullWidth
              haptic
              loading={isSubmitting}
              disabled={hasErrors}
              onPress={handlePress}
            >
              Login
            </Button>

            <View className="flex-row justify-center items-center gap-1">
              <Caption className="text-gray-500">Don't have an account?</Caption>
              <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                <Caption weight="semibold" className="text-primary">
                  Create one
                </Caption>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
