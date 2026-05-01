import React, { useEffect } from 'react';
import { View, ViewProps } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface SkeletonProps extends ViewProps {
  width?: number | string;
  height?: number;
  radius?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  radius = 8,
  style,
  ...props
}) => {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.4, { duration: 800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius: radius,
          backgroundColor: '#e5e7eb',
        },
        animatedStyle,
        style,
      ]}
      {...props}
    />
  );
};

export const ProductCardSkeleton: React.FC<{ horizontal?: boolean }> = ({ horizontal }) => (
  <View
    className="bg-white rounded-2xl overflow-hidden"
    style={horizontal ? { width: 160, height: 290 } : { width: '47%' }}
  >
    <Skeleton height={horizontal ? 140 : 160} radius={0} />
    <View className="p-3 gap-2">
      <Skeleton height={12} width="60%" />
      <Skeleton height={14} width="85%" />
      <Skeleton height={14} width="50%" />
      <Skeleton height={16} width="45%" radius={6} />
    </View>
  </View>
);

export const ProductGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <View className="flex-row flex-wrap px-4" style={{ gap: 12 }}>
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </View>
);

export const CategorySectionSkeleton: React.FC = () => (
  <View className="mb-6">
    {/* Section header */}
    <View className="flex-row items-center justify-between px-4 mb-3">
      <Skeleton height={18} width={120} />
      <Skeleton height={14} width={60} />
    </View>
    {/* Horizontal cards */}
    <View className="flex-row pl-4" style={{ gap: 12 }}>
      {Array.from({ length: 4 }).map((_, i) => (
        <ProductCardSkeleton key={i} horizontal />
      ))}
    </View>
  </View>
);

export const HomeSkeleton: React.FC = () => (
  <View className="mt-2">
    {Array.from({ length: 4 }).map((_, i) => (
      <CategorySectionSkeleton key={i} />
    ))}
  </View>
);
