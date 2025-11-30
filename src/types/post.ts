// Local Post type (used in UI components)
// This can be mapped from PostDto or used directly

export interface PostUser {
  id: string;
  username: string;
  avatarUrl: string;
}

export interface Post {
  id: string;
  user: PostUser;
  imageUrl: string;
  caption: string;
  likesCount: number;
  commentsCount: number;
  isLiked?: boolean;
  createdAt: string;
}

/**
 * Map API PostDto to local Post type
 */
export function mapPostDtoToPost(dto: {
  id: number;
  user: { id: number; username: string; avatar_url: string | null; name?: string };
  image_url: string;
  caption: string | null;
  likes_count: number;
  comments_count: number;
  is_liked?: boolean;
  created_at: string;
}): Post {
  return {
    id: String(dto.id),
    user: {
      id: String(dto.user.id),
      username: dto.user.username,
      avatarUrl: dto.user.avatar_url || 'https://i.pravatar.cc/150?img=1',
    },
    imageUrl: dto.image_url,
    caption: dto.caption || '',
    likesCount: dto.likes_count ?? 0,
    commentsCount: dto.comments_count ?? 0,
    isLiked: dto.is_liked,
    createdAt: dto.created_at,
  };
}
