import apiClient from './client';
import { API_CONFIG } from './config';
import type {
  LoginRequest,
  LoginResponse,
  LoginResponseData,
  RegisterRequest,
  RegisterResponse,
  RegisterResponseData,
  AuthUserDto,
  ApiResponse,
} from './types';

/**
 * Auth API functions - matching Laravel response format
 */

export async function login(credentials: LoginRequest): Promise<LoginResponseData> {
  const response = await apiClient.post<LoginResponse>(
    API_CONFIG.ENDPOINTS.LOGIN,
    credentials
  );
  // Laravel wraps in { data: { user, token }, message, errors }
  return response.data.data;
}

export async function register(data: RegisterRequest): Promise<RegisterResponseData> {
  const response = await apiClient.post<RegisterResponse>(
    API_CONFIG.ENDPOINTS.REGISTER,
    data
  );
  // Laravel wraps in { data: { user, token }, message, errors }
  return response.data.data;
}

export async function logout(): Promise<void> {
  await apiClient.post(API_CONFIG.ENDPOINTS.LOGOUT);
}

export async function getCurrentUser(): Promise<AuthUserDto> {
  const response = await apiClient.get<ApiResponse<{ user: AuthUserDto }>>(
    API_CONFIG.ENDPOINTS.USER
  );
  return response.data.data.user;
}
