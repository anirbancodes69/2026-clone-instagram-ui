import {
  Image,
  StyleSheet,
  Text,
  View,
  Pressable,
  useWindowDimensions,
} from 'react-native';

import type { Post } from '@app-types/post';
import { timeAgo } from '../utils/timeAgo';
import { colors, spacing, typography } from '../theme';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const { width: screenWidth } = useWindowDimensions();
  const formattedLikes = post.likesCount.toLocaleString();

  return (
    <View style={styles.container}>
      {/* Header: Avatar + Username + Menu */}
      <View style={styles.header}>
        <Pressable style={styles.headerLeft}>
          <Image
            source={{ uri: post.user.avatarUrl }}
            style={styles.avatar}
          />
          <Text style={styles.username} numberOfLines={1}>
            {post.user.username}
          </Text>
        </Pressable>
        <Pressable style={styles.menuButton} hitSlop={8}>
          <Text style={styles.menuIcon}>•••</Text>
        </Pressable>
      </View>

      {/* Main Image - responsive width with 1:1 aspect ratio */}
      <Image
        source={{ uri: post.imageUrl }}
        style={[styles.postImage, { width: screenWidth }]}
        resizeMode="cover"
      />

      {/* Action Buttons Row */}
      <View style={styles.actionsRow}>
        <View style={styles.actionsLeft}>
          <Pressable style={styles.actionButton} hitSlop={4}>
            <Text style={[styles.actionIcon, post.isLiked && styles.actionIconLiked]}>
              {post.isLiked ? '♥' : '♡'}
            </Text>
          </Pressable>
          <Pressable style={styles.actionButton} hitSlop={4}>
            <Text style={styles.actionIcon}>💬</Text>
          </Pressable>
          <Pressable style={styles.actionButton} hitSlop={4}>
            <Text style={styles.actionIcon}>➤</Text>
          </Pressable>
        </View>
        <Pressable style={styles.actionButton} hitSlop={4}>
          <Text style={styles.actionIcon}>☆</Text>
        </Pressable>
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        {/* Likes Count */}
        <Text style={styles.likesCount}>{formattedLikes} likes</Text>

        {/* Caption */}
        <Text style={styles.captionText} numberOfLines={3}>
          <Text style={styles.captionUsername}>{post.user.username}</Text>
          {'  '}
          <Text style={styles.captionBody}>{post.caption}</Text>
        </Text>

        {/* View Comments Link */}
        {post.commentsCount > 0 && (
          <Pressable>
            <Text style={styles.commentsLink}>
              View all {post.commentsCount} comments
            </Text>
          </Pressable>
        )}

        {/* Timestamp */}
        <Text style={styles.timestamp}>{timeAgo(post.createdAt)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    marginBottom: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: spacing.sm,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.borderLight,
    marginRight: spacing.sm,
  },
  username: {
    ...typography.labelBold,
    flex: 1,
  },
  menuButton: {
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xs,
  },
  menuIcon: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '700',
    letterSpacing: 2,
  },

  // Post Image
  postImage: {
    aspectRatio: 1,
    backgroundColor: colors.borderLight,
  },

  // Actions Row
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  actionsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginRight: spacing.lg,
  },
  actionIcon: {
    fontSize: 24,
    color: colors.textPrimary,
  },
  actionIconLiked: {
    color: colors.like,
  },

  // Content Section
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  likesCount: {
    ...typography.labelBold,
    marginBottom: spacing.xs,
  },
  captionText: {
    ...typography.body,
    marginBottom: spacing.xs,
  },
  captionUsername: {
    fontWeight: '600',
  },
  captionBody: {
    fontWeight: '400',
  },
  commentsLink: {
    ...typography.link,
    marginBottom: spacing.xs,
  },
  timestamp: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
});
