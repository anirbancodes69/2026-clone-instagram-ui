import type { Post } from '@app-types/post';

// Helper to create dates relative to now
const hoursAgo = (hours: number): string => {
  const date = new Date();
  date.setHours(date.getHours() - hours);
  return date.toISOString();
};

export const dummyPosts: Post[] = [
  {
    id: '1',
    user: {
      id: 'u1',
      username: 'johndoe',
      avatarUrl: 'https://i.pravatar.cc/150?img=1',
    },
    imageUrl: 'https://picsum.photos/seed/post1/600/600',
    caption: 'Beautiful sunset at the beach today! 🌅 #sunset #beach #vibes',
    likesCount: 1243,
    commentsCount: 89,
    createdAt: hoursAgo(2),
  },
  {
    id: '2',
    user: {
      id: 'u2',
      username: 'jane_smith',
      avatarUrl: 'https://i.pravatar.cc/150?img=5',
    },
    imageUrl: 'https://picsum.photos/seed/post2/600/750',
    caption: 'Coffee and code ☕️ Perfect morning routine',
    likesCount: 567,
    commentsCount: 42,
    createdAt: hoursAgo(5),
  },
  {
    id: '3',
    user: {
      id: 'u3',
      username: 'travel_mike',
      avatarUrl: 'https://i.pravatar.cc/150?img=8',
    },
    imageUrl: 'https://picsum.photos/seed/post3/600/600',
    caption: 'Exploring the mountains of Switzerland 🏔️ This view never gets old! #travel #switzerland #mountains',
    likesCount: 3421,
    commentsCount: 156,
    createdAt: hoursAgo(8),
  },
  {
    id: '4',
    user: {
      id: 'u4',
      username: 'foodie_anna',
      avatarUrl: 'https://i.pravatar.cc/150?img=9',
    },
    imageUrl: 'https://picsum.photos/seed/post4/600/600',
    caption: 'Homemade pasta night 🍝 Recipe in bio!',
    likesCount: 892,
    commentsCount: 67,
    createdAt: hoursAgo(12),
  },
  {
    id: '5',
    user: {
      id: 'u5',
      username: 'fitness_alex',
      avatarUrl: 'https://i.pravatar.cc/150?img=12',
    },
    imageUrl: 'https://picsum.photos/seed/post5/600/750',
    caption: 'Leg day complete! 💪 No excuses, just results. #fitness #gym #motivation',
    likesCount: 2156,
    commentsCount: 203,
    createdAt: hoursAgo(18),
  },
  {
    id: '6',
    user: {
      id: 'u6',
      username: 'artsy_emma',
      avatarUrl: 'https://i.pravatar.cc/150?img=16',
    },
    imageUrl: 'https://picsum.photos/seed/post6/600/600',
    caption: 'New painting finally done! 🎨 What do you think?',
    likesCount: 1876,
    commentsCount: 134,
    createdAt: hoursAgo(24),
  },
  {
    id: '7',
    user: {
      id: 'u7',
      username: 'tech_sam',
      avatarUrl: 'https://i.pravatar.cc/150?img=33',
    },
    imageUrl: 'https://picsum.photos/seed/post7/600/600',
    caption: 'New desk setup complete! Ready to build some cool stuff 🚀 #developer #setup #workspace',
    likesCount: 4532,
    commentsCount: 287,
    createdAt: hoursAgo(36),
  },
  {
    id: '8',
    user: {
      id: 'u8',
      username: 'nature_lisa',
      avatarUrl: 'https://i.pravatar.cc/150?img=20',
    },
    imageUrl: 'https://picsum.photos/seed/post8/600/750',
    caption: 'Found this hidden waterfall on my hike today 💧 Nature is amazing!',
    likesCount: 2891,
    commentsCount: 178,
    createdAt: hoursAgo(48),
  },
];

