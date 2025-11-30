import { useState, useEffect, useCallback } from 'react';

import { getPosts } from '../api/posts';
import { getApiErrorMessage } from '../api/client';
import { USE_DEMO_MODE } from '../api/config';
import { dummyPosts } from '../mock/posts';
import type { PostDto } from '../api/types';
import type { Post } from '@app-types/post';

interface UsePostsState {
  posts: PostDto[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  hasMore: boolean;
  currentPage: number;
}

interface UsePostsReturn extends UsePostsState {
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
}

// Convert dummy posts to PostDto format for consistency
function convertDummyPostsToDto(): PostDto[] {
  return dummyPosts.map((post: Post) => ({
    id: Number(post.id),
    user: {
      id: Number(post.user.id.replace('u', '')),
      username: post.user.username,
      avatar_url: post.user.avatarUrl,
    },
    image_url: post.imageUrl,
    caption: post.caption,
    likes_count: post.likesCount,
    comments_count: post.commentsCount,
    is_liked: false,
    created_at: post.createdAt,
  }));
}

export function usePosts(): UsePostsReturn {
  const [state, setState] = useState<UsePostsState>({
    posts: [],
    isLoading: true,
    isRefreshing: false,
    error: null,
    hasMore: false,
    currentPage: 1,
  });

  // Fetch posts
  const fetchPosts = useCallback(async (page: number, isRefresh = false) => {
    try {
      if (isRefresh) {
        setState((prev) => ({ ...prev, isRefreshing: true, error: null }));
      } else if (page === 1) {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));
      }

      // Use demo data if demo mode is enabled
      if (USE_DEMO_MODE) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        const demoPosts = convertDummyPostsToDto();
        setState((prev) => ({
          ...prev,
          posts: demoPosts,
          isLoading: false,
          isRefreshing: false,
          error: null,
          hasMore: false,
          currentPage: 1,
        }));
        return;
      }

      // Use real API - getPosts returns { posts, pagination }
      const response = await getPosts({ page, per_page: 10 });

      setState((prev) => ({
        ...prev,
        posts: page === 1 ? response.posts : [...prev.posts, ...response.posts],
        isLoading: false,
        isRefreshing: false,
        error: null,
        hasMore: response.pagination.current_page < response.pagination.last_page,
        currentPage: response.pagination.current_page,
      }));
    } catch (error) {
      const message = getApiErrorMessage(error);
      
      // On error, fall back to demo data
      const demoPosts = convertDummyPostsToDto();
      setState((prev) => ({
        ...prev,
        posts: demoPosts,
        isLoading: false,
        isRefreshing: false,
        error: message,
        hasMore: false,
      }));
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchPosts(1);
  }, [fetchPosts]);

  // Refresh
  const refresh = useCallback(async () => {
    await fetchPosts(1, true);
  }, [fetchPosts]);

  // Load more
  const loadMore = useCallback(async () => {
    if (!state.isLoading && !state.isRefreshing && state.hasMore) {
      await fetchPosts(state.currentPage + 1);
    }
  }, [fetchPosts, state.isLoading, state.isRefreshing, state.hasMore, state.currentPage]);

  return {
    ...state,
    refresh,
    loadMore,
  };
}
