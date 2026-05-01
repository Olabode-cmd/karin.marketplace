// Purpose of this file is to return errors based on status code.
import { AxiosError } from 'axios';

export const ERROR_MESSAGES = {
  400: 'Invalid request. Please check your input.',
  401: 'You are not authorized. Please login again.',
  403: 'You do not have permission to perform this action.',
  404: 'The requested resource was not found.',
  408: 'Request timeout. Please try again.',
  409: 'A conflict occurred. Please refresh and try again.',
  422: 'Validation failed. Please check your input.',
  429: 'Too many requests. Please slow down.',
  500: 'Server error. Please try again later.',
  502: 'Bad gateway. Please try again later.',
  503: 'Service unavailable. Please try again later.',
  504: 'Gateway timeout. Please try again later.',
  NETWORK: 'Network error. Please check your connection.',
  UNKNOWN: 'Something went wrong. Please try again.',
} as const;

export interface ErrorResponse {
  message: string;
  statusCode?: number;
  code?: string;
}

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    const serverMessage = error.response?.data?.message;
    if (serverMessage && typeof serverMessage === 'string') {
      return serverMessage;
    }

    const statusCode = error.response?.status;
    if (statusCode && statusCode in ERROR_MESSAGES) {
      return ERROR_MESSAGES[statusCode as keyof typeof ERROR_MESSAGES];
    }

    if (error.code === 'ECONNABORTED' || error.code === 'ERR_NETWORK') {
      return ERROR_MESSAGES.NETWORK;
    }

    if (error.message) {
      return error.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return ERROR_MESSAGES.UNKNOWN;
};

export const handleApiError = (error: unknown): ErrorResponse => {
  const message = getErrorMessage(error);
  
  let statusCode: number | undefined;
  let code: string | undefined;

  if (error instanceof AxiosError) {
    statusCode = error.response?.status;
    code = error.code;
  }

  return {
    message,
    statusCode,
    code,
  };
};
