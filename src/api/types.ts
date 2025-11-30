/**
 * API Response Types - Matching Laravel API format
 */

// Base API Response wrapper (Laravel format)
export interface ApiResponse<T> {
  data: T;
  message: string;
  errors: Record<string, string[]> | null;
}

// Error response
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthUserDto {
  id: number;
  username: string;
  name: string;
  email: string;
  avatar_url: string | null;
  bio: string | null;
  posts_count?: number;
  followers_count?: number;
  following_count?: number;
  created_at?: string;
}

// Laravel wraps response in { data: { user, token }, message, errors }
export interface LoginResponseData {
  user: AuthUserDto;
  token: string;
}

export interface RegisterResponseData {
  user: AuthUserDto;
  token: string;
}

// Full response types
export type LoginResponse = ApiResponse<LoginResponseData>;
export type RegisterResponse = ApiResponse<RegisterResponseData>;

// Post Types
export interface PostUserDto {
  id: number;
  username: string;
  name?: string;
  avatar_url: string | null;
}

export interface PostDto {
  id: number;
  user: PostUserDto;
  image_url: string;
  caption: string | null;
  likes_count: number;
  comments_count: number;
  is_liked?: boolean;
  created_at: string;
}

// Laravel pagination structure
export interface PaginationDto {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface PostsResponseData {
  posts: PostDto[];
  pagination: PaginationDto;
}

export type PostsResponse = ApiResponse<PostsResponseData>;

// Comment Types
export interface CommentDto {
  id: number;
  user: PostUserDto;
  text: string;
  created_at: string;
}
