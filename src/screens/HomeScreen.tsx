import {
  FlatList,
  StyleSheet,
  View,
  RefreshControl,
  Text,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { useCallback, useMemo } from 'react';

import { PostCard, FeedHeader } from '@components/index';
import { usePosts } from '../hooks/usePosts';
import { colors, spacing, typography } from '../theme';
import { mapPostDtoToPost, type Post } from '@app-types/post';
import type { PostDto } from '../api/types';

// Fallback to dummy data when API is not available
import { dummyPosts } from '../mock/posts';

export default function HomeScreen() {
  const { posts, isLoading, isRefreshing, error, refresh, loadMore, hasMore } = usePosts();

  // Map API posts to local Post type
  // Only use dummy data if there's an error AND we have no posts
  const feedPosts: Post[] = useMemo(() => {
    // If we have posts from API, use them
    if (posts.length > 0) {
      return posts.map((dto: PostDto) => mapPostDtoToPost(dto));
    }
    
    // If loading, return empty array (will show loading spinner)
    if (isLoading) {
      return [];
    }
    
    // If error and no posts, use dummy data as fallback
    if (error) {
      return dummyPosts;
    }
    
    // No posts and not loading - empty state
    return [];
  }, [posts, isLoading, error]);

  const renderItem = useCallback(
    ({ item }: { item: Post }) => <PostCard post={item} />,
    []
  );

  const keyExtractor = useCallback((item: Post, index: number) => `${item.id}-${index}`, []);

  const renderFooter = useCallback(() => {
    if (!hasMore || posts.length === 0) return null;
    
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color={colors.textSecondary} />
      </View>
    );
  }, [hasMore, posts.length]);

  const renderEmpty = useCallback(() => {
    if (isLoading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.textSecondary} />
          <Text style={styles.loadingText}>Loading posts...</Text>
        </View>
      );
    }

    return (
      <View style={styles.centered}>
        <Text style={styles.emptyTitle}>No Posts Yet</Text>
        <Text style={styles.emptySubtitle}>
          Follow people to see their posts here.
        </Text>
      </View>
    );
  }, [isLoading]);

  const renderError = useCallback(() => {
    if (!error) return null;

    return (
      <View style={styles.errorBanner}>
        <Text style={styles.errorText}>
          ⚠️ {posts.length === 0 ? 'Using offline data. ' : ''}{error}
        </Text>
        <Pressable onPress={refresh} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }, [error, refresh, posts.length]);

  return (
    <View style={styles.container}>
      <FeedHeader />
      {renderError()}
      <FlatList
        data={feedPosts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          feedPosts.length === 0 && styles.listContentEmpty,
        ]}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={colors.textSecondary}
          />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  listContentEmpty: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    paddingVertical: 60,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  errorBanner: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  errorText: {
    flex: 1,
    fontSize: 12,
    color: '#92400E',
  },
  retryButton: {
    marginLeft: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: '#92400E',
    borderRadius: 4,
  },
  retryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  footer: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
});
