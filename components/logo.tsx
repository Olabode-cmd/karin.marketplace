import React from 'react';
import { Text, View } from 'react-native';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';
type LogoMode = 'light' | 'dark';

interface LogoProps {
  size?: LogoSize;
  mode?: LogoMode;
}

const sizeStyles: Record<LogoSize, { fontSize: number; dotSize: number }> = {
  sm: { fontSize: 20, dotSize: 6 },
  md: { fontSize: 28, dotSize: 8 },
  lg: { fontSize: 40, dotSize: 10 },
  xl: { fontSize: 56, dotSize: 14 },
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
      <Text
        className={`${textColor} font-bold tracking-tight`}
        style={{ fontSize, lineHeight: fontSize * 1.2 }}
      >
        karin
      </Text>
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
