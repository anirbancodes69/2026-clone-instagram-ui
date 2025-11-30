import { Platform } from 'react-native';
import Constants from 'expo-constants';

/**
 * API Configuration
 * 
 * For Android emulator: 10.0.2.2 maps to host machine's localhost
 * For iOS simulator: localhost works directly  
 * For real devices: use your machine's local IP address
 */

// Set to false to use real Laravel API
export const USE_DEMO_MODE = false;

// Determine the base URL based on platform and environment
const getBaseUrl = (): string => {
  if (__DEV__) {
    // Try to get the host from Expo's manifest
    const debuggerHost = Constants.expoConfig?.hostUri ?? Constants.manifest?.debuggerHost;
    
    if (debuggerHost) {
      // Extract IP from debuggerHost (format: "192.168.1.2:8081")
      const host = debuggerHost.split(':')[0];
      // Use the same IP but with Laravel's port
      return `http://${host}:8000`;
    }
    
    // Fallback for different platforms
    if (Platform.OS === 'android') {
      // Android emulator uses 10.0.2.2 to access host machine
      return 'http://10.0.2.2:8000';
    }
    
    // iOS simulator and web can use localhost
    return 'http://localhost:8000';
  }
  
  // Production URL (update this when you deploy)
  return 'https://your-production-api.com';
};

export const API_CONFIG = {
  BASE_URL: getBaseUrl(),
  TIMEOUT: 30000, // 30 seconds
  
  // API Endpoints - matching your Laravel routes
  ENDPOINTS: {
    // Auth
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    USER: '/api/me',
    
    // Posts
    POSTS: '/api/posts',
    POST_DETAIL: (id: string) => `/api/posts/${id}`,
    POST_LIKE: (id: string) => `/api/posts/${id}/like`,
    POST_UNLIKE: (id: string) => `/api/posts/${id}/unlike`,
    POST_COMMENTS: (id: string) => `/api/posts/${id}/comments`,
    
    // Users
    USER_PROFILE: (username: string) => `/api/users/${username}`,
    USER_POSTS: (username: string) => `/api/users/${username}/posts`,
  },
} as const;
