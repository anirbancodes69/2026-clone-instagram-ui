import apiClient from './client';
import { API_CONFIG } from './config';
import type { PostDto, PostsResponse, PostsResponseData, ApiResponse } from './types';

/**
 * Posts API functions - matching Laravel response format
 */

export interface GetPostsParams {
  page?: number;
  per_page?: number;
}

export async function getPosts(params?: GetPostsParams): Promise<PostsResponseData> {
  const response = await apiClient.get<PostsResponse>(
    API_CONFIG.ENDPOINTS.POSTS,
    { params }
  );
  // Laravel wraps in { data: { posts, ... }, message, errors }
  return response.data.data;
}

export async function getPost(id: string): Promise<PostDto> {
  const response = await apiClient.get<ApiResponse<{ post: PostDto }>>(
    API_CONFIG.ENDPOINTS.POST_DETAIL(id)
  );
  return response.data.data.post;
}

export async function likePost(id: string): Promise<void> {
  await apiClient.post(API_CONFIG.ENDPOINTS.POST_LIKE(id));
}

export async function unlikePost(id: string): Promise<void> {
  await apiClient.delete(API_CONFIG.ENDPOINTS.POST_UNLIKE(id));
}

export async function createPost(data: FormData): Promise<PostDto> {
  const response = await apiClient.post<ApiResponse<{ post: PostDto }>>(
    API_CONFIG.ENDPOINTS.POSTS,
    data,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return response.data.data.post;
}
