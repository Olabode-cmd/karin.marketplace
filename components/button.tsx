import React, { useCallback } from "react";
import {
  ActivityIndicator,
  TouchableOpacityProps,
  Pressable,
} from "react-native";
import { StyledText } from "@/components/styled-text";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "danger-outline"
  | "light";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: React.ReactNode;
  fullWidth?: boolean;
  haptic?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary border-2 border-primary",
  secondary: "bg-gray-800",
  outline: "bg-transparent border-2 border-primary",
  ghost: "bg-transparent",
  danger: "bg-red-500",
  "danger-outline": "bg-transparent border-2 border-red-500",
  light: "bg-white/15",
};

const textVariantStyles: Record<ButtonVariant, string> = {
  primary: "text-white",
  secondary: "text-white",
  outline: "text-primary",
  ghost: "text-gray-900",
  danger: "text-white",
  "danger-outline": "text-red-500",
  light: "text-white",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-3",
  md: "px-6 py-4",
  lg: "px-8 py-6",
};

const textSizeStyles: Record<ButtonSize, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  loading = false,
  children,
  fullWidth = false,
  disabled,
  haptic = false,
  className = "",
  onPress,
  ...props
}) => {
  const isDisabled = disabled || loading;
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = useCallback(
    (e: any) => {
      if (haptic) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }

      // Subtle bounce: dip slightly then spring back
      scale.value = withSequence(
        withSpring(0.96, { damping: 10, stiffness: 400, mass: 0.4 }),
        withSpring(1, { damping: 12, stiffness: 300, mass: 0.4 }),
      );

      onPress?.(e);
    },
    [haptic, onPress, scale],
  );

  return (
    <AnimatedPressable
      style={animatedStyle}
      onPress={handlePress}
      disabled={isDisabled}
      className={`
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? "w-full" : ""}
        ${isDisabled ? "opacity-40" : ""}
        rounded-full items-center justify-center flex-row
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "outline" || variant === "ghost" ? "#639922"
            : variant === "danger-outline" ? "#ef4444"
            : "#ffffff"
          }
          size="small"
        />
      ) : (
        <StyledText
          variant={size === "lg" ? "body" : "caption"}
          weight="semibold"
          className={`${textVariantStyles[variant]} ${textSizeStyles[size]}`}
        >
          {children}
        </StyledText>
      )}
    </AnimatedPressable>
  );
};
