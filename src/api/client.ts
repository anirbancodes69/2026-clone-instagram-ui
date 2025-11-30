import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { API_CONFIG } from './config';

// Storage key for auth token
const AUTH_TOKEN_KEY = '@auth_token';

/**
 * Axios API Client with interceptors
 */
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Log the base URL for debugging
console.log('API Base URL:', API_CONFIG.BASE_URL);

/**
 * Request Interceptor
 * - Injects Authorization header when token exists
 * - Logs requests for debugging
 */
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
      
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      // Debug logging
      console.log(`📤 ${config.method?.toUpperCase()} ${config.url}`, config.data || '');
    } catch (error) {
      console.warn('Failed to get auth token from storage:', error);
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * - Handles errors
 * - Logs responses for debugging
 */
apiClient.interceptors.response.use(
  (response) => {
    // Debug logging
    console.log(`📥 ${response.status} ${response.config.url}`, response.data);
    return response;
  },
  async (error: AxiosError) => {
    const status = error.response?.status;
    const data = error.response?.data;
    
    // Debug logging
    console.log(`❌ ${status} ${error.config?.url}`, data || error.message);
    
    if (status === 401) {
      console.warn('Unauthorized: Token expired or invalid');
    } else if (status === 422) {
      console.warn('Validation error:', data);
    } else if (status === 500) {
      console.error('Server error:', error.message);
    } else if (!error.response) {
      console.error('Network error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;

/**
 * Helper to extract error message from API error
 */
export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string; errors?: Record<string, string[]> }>;
    
    // Check for validation errors
    if (axiosError.response?.data?.errors) {
      const firstError = Object.values(axiosError.response.data.errors)[0];
      if (firstError && firstError[0]) {
        return firstError[0];
      }
    }
    
    // Check for message
    if (axiosError.response?.data?.message) {
      return axiosError.response.data.message;
    }
    
    // Network error
    if (!axiosError.response) {
      return 'Network error. Please check your connection.';
    }
    
    // Status-based messages
    switch (axiosError.response.status) {
      case 401:
        return 'Invalid email or password.';
      case 403:
        return 'You do not have permission to perform this action.';
      case 404:
        return 'Resource not found.';
      case 422:
        return 'Please check your input and try again.';
      case 500:
        return 'Server error. Please try again later.';
      default:
        return 'Something went wrong. Please try again.';
    }
  }
  
  return 'An unexpected error occurred.';
}
