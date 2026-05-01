import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import * as Updates from 'expo-updates';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Error Boundary caught an error:', error, errorInfo);
  }

  handleReload = async (): Promise<void> => {
    try {
      await Updates.reloadAsync();
    } catch (error) {
      console.error('Failed to reload app:', error);
      this.setState({ hasError: false, error: null });
    }
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <View className="flex-1 items-center justify-center bg-white px-6">
          <View className="items-center">
            <Text className="text-6xl mb-4">⚠️</Text>
            <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">
              Oops! Something went wrong
            </Text>
            <Text className="text-base text-gray-600 mb-8 text-center">
              We encountered an unexpected error. Please try reloading the app.
            </Text>
            
            {__DEV__ && this.state.error && (
              <View className="bg-red-50 p-4 rounded-lg mb-6 w-full">
                <Text className="text-sm text-red-800 font-mono">
                  {this.state.error.message}
                </Text>
              </View>
            )}

            <TouchableOpacity
              onPress={this.handleReload}
              className="bg-primary px-8 py-4 rounded-lg active:opacity-80"
            >
              <Text className="text-white font-semibold text-base">
                Reload App
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}
