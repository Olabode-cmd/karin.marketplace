import React from 'react';
import { View } from 'react-native';
import { StyledText } from '@/components/styled-text';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';
type LogoMode = 'light' | 'dark';

interface LogoProps {
  size?: LogoSize;
  mode?: LogoMode;
}

const sizeStyles: Record<LogoSize, { fontSize: number; dotSize: number }> = {
  sm: { fontSize: 20, dotSize: 4 },
  md: { fontSize: 28, dotSize: 6 },
  lg: { fontSize: 40, dotSize: 8 },
  xl: { fontSize: 56, dotSize: 10 },
};

const modeStyles: Record<LogoMode, string> = {
  light: 'text-white',
  dark: 'text-gray-900',
};

export const Logo: React.FC<LogoProps> = ({ size = 'md', mode = 'dark' }) => {
  const { fontSize, dotSize } = sizeStyles[size];
  const textColor = modeStyles[mode];

  return (
    <View className="flex-row items-end">
      <StyledText
        variant={size === 'xl' ? 'h1' : size === 'lg' ? 'h2' : size === 'md' ? 'h3' : 'h4'}
        weight="bold"
        className={textColor}
        style={{ letterSpacing: -0.5, lineHeight: fontSize * 1.2 }}
      >
        karin
      </StyledText>
      <View
        className={mode === 'light' ? 'bg-white' : 'bg-primary'}
        style={{
          width: dotSize,
          height: dotSize,
          borderRadius: dotSize / 2,
          marginBottom: fontSize * 0.15,
          marginLeft: 2,
        }}
      />
    </View>
  );
};
