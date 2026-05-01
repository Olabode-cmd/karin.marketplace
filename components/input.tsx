import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, TextInputProps } from 'react-native';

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
  ...props
}) => {
  return (
    <View className={`${containerClassName}`}>
      {label && (
        <Text className="text-sm font-medium text-gray-700 mb-2">
          {label}
        </Text>
      )}
      
      <View
        className={`
          flex-row items-center border rounded-lg px-4
          ${error ? 'border-red-500' : 'border-gray-300'}
          ${props.editable === false ? 'bg-gray-100' : 'bg-white'}
        `}
      >
        {leftIcon && <View className="mr-2">{leftIcon}</View>}
        
        <TextInput
          className={`
            flex-1 py-3 text-base text-gray-900
            ${inputClassName}
          `}
          placeholderTextColor="#9ca3af"
          {...props}
        />
        
        {rightIcon && <View className="ml-2">{rightIcon}</View>}
      </View>
      
      {error && (
        <Text className="text-sm text-red-500 mt-1">
          {error}
        </Text>
      )}
      
      {helperText && !error && (
        <Text className="text-sm text-gray-500 mt-1">
          {helperText}
        </Text>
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
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text className="text-primary font-medium text-sm">
            {showPassword ? 'Hide' : 'Show'}
          </Text>
        </TouchableOpacity>
      }
    />
  );
};

interface TextAreaProps extends InputProps {
  rows?: number;
}

export const TextArea: React.FC<TextAreaProps> = ({
  rows = 4,
  ...props
}) => {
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

export const SearchInput: React.FC<SearchInputProps> = ({
  onClear,
  value,
  ...props
}) => {
  return (
    <Input
      {...props}
      value={value}
      leftIcon={
        <Text className="text-gray-400 text-lg">🔍</Text>
      }
      rightIcon={
        value ? (
          <TouchableOpacity onPress={onClear}>
            <Text className="text-gray-400 text-lg">✕</Text>
          </TouchableOpacity>
        ) : undefined
      }
    />
  );
};
