import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, TextInputProps } from 'react-native';
import { Label, Caption, StyledText } from '@/components/styled-text';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  inputClassName?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  containerClassName = '',
  inputClassName = '',
  onFocus,
  onBlur,
  ...props
}) => {
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? 'border-red-400'
    : focused
    ? 'border-primary'
    : 'border-gray-200';

  const bgColor = props.editable === false ? 'bg-gray-50' : 'bg-gray-50';

  return (
    <View className={containerClassName}>
      {label && (
        <Label weight="medium" className="text-gray-600 mb-1.5">
          {label}
        </Label>
      )}

      <View
        className={`flex-row items-center border rounded-xl px-4 ${borderColor} ${bgColor}`}
      >
        {leftIcon && <View className="mr-3">{leftIcon}</View>}

        <TextInput
          className={`flex-1 py-4 text-gray-900 ${inputClassName}`}
          style={{ fontFamily: 'Manrope_400Regular', fontSize: 15 }}
          placeholderTextColor="#a1a1aa"
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...props}
        />

        {rightIcon && <View className="ml-3">{rightIcon}</View>}
      </View>

      {error && (
        <Caption className="text-red-500 mt-1.5">{error}</Caption>
      )}

      {helperText && !error && (
        <Caption className="text-gray-400 mt-1.5">{helperText}</Caption>
      )}
    </View>
  );
};

interface PasswordInputProps extends Omit<InputProps, 'secureTextEntry' | 'rightIcon'> {}

export const PasswordInput: React.FC<PasswordInputProps> = (props) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Input
      {...props}
      secureTextEntry={!showPassword}
      rightIcon={
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          className="p-2"
        >
          <StyledText variant="caption" weight="semibold" className="text-primary">
            {showPassword ? 'Hide' : 'Show'}
          </StyledText>
        </TouchableOpacity>
      }
    />
  );
};

interface TextAreaProps extends InputProps {
  rows?: number;
}

export const TextArea: React.FC<TextAreaProps> = ({ rows = 4, ...props }) => {
  return (
    <Input
      {...props}
      multiline
      numberOfLines={rows}
      textAlignVertical="top"
      inputClassName="min-h-[100px]"
    />
  );
};

interface SearchInputProps extends Omit<InputProps, 'leftIcon'> {
  onClear?: () => void;
}

export const SearchInput: React.FC<SearchInputProps> = ({ onClear, value, ...props }) => {
  return (
    <Input
      {...props}
      value={value}
      rightIcon={
        value ? (
          <TouchableOpacity onPress={onClear}>
            <StyledText variant="caption" className="text-gray-400">✕</StyledText>
          </TouchableOpacity>
        ) : undefined
      }
    />
  );
};
