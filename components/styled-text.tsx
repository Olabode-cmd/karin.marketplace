import React from 'react';
import { Text, TextProps } from 'react-native';

type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'label';
type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';

interface StyledTextProps extends TextProps {
  variant?: TextVariant;
  weight?: TextWeight;
}

const variantStyles: Record<TextVariant, { fontSize: number; lineHeight: number; isHeading: boolean }> = {
  h1: { fontSize: 32, lineHeight: 40, isHeading: true },
  h2: { fontSize: 28, lineHeight: 36, isHeading: true },
  h3: { fontSize: 24, lineHeight: 32, isHeading: true },
  h4: { fontSize: 20, lineHeight: 28, isHeading: true },
  body: { fontSize: 16, lineHeight: 24, isHeading: false },
  caption: { fontSize: 14, lineHeight: 20, isHeading: false },
  label: { fontSize: 12, lineHeight: 16, isHeading: false },
};

const getFontFamily = (isHeading: boolean, weight: TextWeight): string => {
  if (isHeading) {
    switch (weight) {
      case 'regular':
        return 'DMSans_400Regular';
      case 'medium':
        return 'DMSans_500Medium';
      case 'semibold':
        return 'DMSans_600SemiBold';
      case 'bold':
        return 'DMSans_700Bold';
      default:
        return 'DMSans_600SemiBold';
    }
  } else {
    switch (weight) {
      case 'regular':
        return 'Manrope_400Regular';
      case 'medium':
        return 'Manrope_500Medium';
      case 'semibold':
        return 'Manrope_600SemiBold';
      case 'bold':
        return 'Manrope_700Bold';
      default:
        return 'Manrope_400Regular';
    }
  }
};

export const StyledText: React.FC<StyledTextProps> = ({
  variant = 'body',
  weight = 'regular',
  style,
  ...props
}) => {
  const { fontSize, lineHeight, isHeading } = variantStyles[variant];
  const fontFamily = getFontFamily(isHeading, weight);

  return (
    <Text
      style={[
        {
          fontFamily,
          fontSize,
          lineHeight,
        },
        style,
      ]}
      {...props}
    />
  );
};

export const H1: React.FC<Omit<StyledTextProps, 'variant'>> = (props) => (
  <StyledText variant="h1" weight="bold" {...props} />
);

export const H2: React.FC<Omit<StyledTextProps, 'variant'>> = (props) => (
  <StyledText variant="h2" weight="bold" {...props} />
);

export const H3: React.FC<Omit<StyledTextProps, 'variant'>> = (props) => (
  <StyledText variant="h3" weight="semibold" {...props} />
);

export const H4: React.FC<Omit<StyledTextProps, 'variant'>> = (props) => (
  <StyledText variant="h4" weight="semibold" {...props} />
);

export const BodyText: React.FC<Omit<StyledTextProps, 'variant'>> = (props) => (
  <StyledText variant="body" {...props} />
);

export const Caption: React.FC<Omit<StyledTextProps, 'variant'>> = (props) => (
  <StyledText variant="caption" {...props} />
);

export const Label: React.FC<Omit<StyledTextProps, 'variant'>> = (props) => (
  <StyledText variant="label" weight="medium" {...props} />
);
