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
import { H2, BodyText, Caption } from '@/components/styled-text';
import { registerSchema, RegisterFormData } from '@/utils/validation';

export default function RegisterScreen() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
  });

  const hasErrors = Object.keys(errors).length > 0;

  const onSubmit = (_data: RegisterFormData) => {
    Toast.show({
      type: 'info',
      text1: 'API not ready',
      text2: 'Registration is not available yet.',
    });
  };

  const handlePress = () => {
    const v = getValues();
    const isEmpty = !v.firstName?.trim() || !v.lastName?.trim() || !v.email?.trim() || !v.username?.trim() || !v.password?.trim();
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
              Create account
            </H2>
            <BodyText className="text-gray-500">
              Fill in your details to get started.
            </BodyText>
          </View>

          <View className="gap-4">
            <View className="flex-row gap-3">
              <View className="flex-1">
                <Controller
                  control={control}
                  name="firstName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      label="First name"
                      placeholder="John"
                      autoCapitalize="words"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.firstName?.message}
                    />
                  )}
                />
              </View>
              <View className="flex-1">
                <Controller
                  control={control}
                  name="lastName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      label="Last name"
                      placeholder="Doe"
                      autoCapitalize="words"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.lastName?.message}
                    />
                  )}
                />
              </View>
            </View>

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Email"
                  placeholder="john@example.com"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoCorrect={false}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="username"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Username"
                  placeholder="john_doe"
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
                  placeholder="Min. 6 characters"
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
              Create account
            </Button>

            <View className="flex-row justify-center items-center gap-1">
              <Caption className="text-gray-500">Already have an account?</Caption>
              <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                <Caption weight="semibold" className="text-primary">
                  Login
                </Caption>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
