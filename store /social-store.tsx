import { create } from 'zustand';
import { Post, Story, Notification, User, FriendRequest, VideoReel, SearchResult, TrendingTopic, AppSettings } from '@/types';

interface SocialState {
  posts: Post[];
  stories: Story[];
  notifications: Notification[];
  friendRequests: FriendRequest[];
  reels: VideoReel[];
  trendingTopics: TrendingTopic[];
  searchResults: SearchResult[];
  currentUser: User;
  settings: AppSettings;
  friends: User[];
  
  // Post actions
  toggleLike: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  toggleCommentLike: (postId: string, commentId: string) => void;
  addPost: (content: string, image?: string, video?: string) => void;
  sharePost: (postId: string) => void;
  
  // Story actions
  viewStory: (storyId: string) => void;
  addStory: (image: string, video?: string) => void;
  
  // Notification actions
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  
  // Friend actions
  sendFriendRequest: (userId: string) => void;
  acceptFriendRequest: (requestId: string) => void;
  declineFriendRequest: (requestId: string) => void;
  removeFriend: (userId: string) => void;
  
  // Search actions
  search: (query: string) => void;
  clearSearch: () => void;
  
  // Settings actions
  updateSettings: (settings: Partial<AppSettings>) => void;
  toggleTheme: () => void;
}

const mockCurrentUser: User = {
  id: 'current-user',
  name: 'You',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  bio: 'Living life to the fullest 🌟 | Photography enthusiast 📸 | Coffee lover ☕',
  location: 'New York, NY',
  joinDate: new Date('2020-03-15'),
  friendsCount: 1234,
  postsCount: 89,
  photosCount: 567,
  coverPhoto: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop',
  isOnline: true,
};

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    isOnline: true,
    bio: 'Travel enthusiast 🌍 | Nature photographer',
    location: 'San Francisco, CA',
    joinDate: new Date('2019-08-20'),
    friendsCount: 892,
    postsCount: 156,
    photosCount: 234,
  },
  {
    id: '2',
    name: 'Mike Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    isOnline: false,
    bio: 'Food blogger | Chef in training 👨‍🍳',
    location: 'Los Angeles, CA',
    joinDate: new Date('2020-01-10'),
    friendsCount: 567,
    postsCount: 89,
    photosCount: 123,
  },
  {
    id: '3',
    name: 'Emma Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    isOnline: true,
    bio: 'Dancer 💃 | Fitness coach | Positive vibes only ✨',
    location: 'Miami, FL',
    joinDate: new Date('2018-11-05'),
    friendsCount: 1456,
    postsCount: 234,
    photosCount: 345,
  },
  {
    id: '4',
    name: 'Alex Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    isOnline: false,
    bio: 'Tech entrepreneur | Coffee addict ☕',
    location: 'Austin, TX',
    joinDate: new Date('2021-02-14'),
    friendsCount: 789,
    postsCount: 67,
    photosCount: 98,
  },
];

const mockPosts: Post[] = [
  {
    id: '1',
    user: mockUsers[0],
    content: 'Just finished an amazing hike in the mountains! The view was absolutely breathtaking. Nature never fails to amaze me 🏔️✨ #hiking #nature #mountains',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: 24,
    shares: 5,
    isLiked: false,
    type: 'image',
    hashtags: ['#hiking', '#nature', '#mountains'],
    location: 'Rocky Mountains, CO',
    comments: [
      {
        id: '1',
        user: mockUsers[1],
        content: 'Wow, that looks incredible! Which trail did you take?',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        likes: 3,
        isLiked: false,
      },
    ],
  },
  {
    id: '2',
    user: mockUsers[1],
    content: 'Excited to share that I just launched my new photography portfolio! Check it out and let me know what you think 📸 #photography #portfolio #newlaunch',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    likes: 18,
    shares: 12,
    isLiked: true,
    type: 'text',
    hashtags: ['#photography', '#portfolio', '#newlaunch'],
    comments: [
      {
        id: '2',
        user: mockUsers[2],
        content: 'Your work is amazing! Love the composition in your latest shots.',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        likes: 2,
        isLiked: false,
      },
      {
        id: '3',
        user: mockCurrentUser,
        content: 'Congratulations! Your portfolio looks fantastic 🎉',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        likes: 1,
        isLiked: false,
      },
    ],
  },
  {
    id: '3',
    user: mockUsers[2],
    content: 'Sunday brunch with the best company! Sometimes the simple moments are the most precious ones ☕️🥐 #brunch #friends #goodvibes',
    image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=500&h=300&fit=crop',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: 31,
    shares: 8,
    isLiked: false,
    type: 'image',
    hashtags: ['#brunch', '#friends', '#goodvibes'],
    location: 'Miami Beach, FL',
    comments: [],
  },
  {
    id: '4',
    user: mockUsers[3],
    content: 'Working on something exciting! Can\'t wait to share it with you all 🚀 #startup #tech #innovation',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    likes: 45,
    shares: 15,
    isLiked: false,
    type: 'text',
    hashtags: ['#startup', '#tech', '#innovation'],
    location: 'Austin, TX',
    comments: [
      {
        id: '4',
        user: mockCurrentUser,
        content: 'Sounds intriguing! Looking forward to the reveal 👀',
        timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000),
        likes: 5,
        isLiked: false,
      },
    ],
  },
];

const mockStories: Story[] = [
  {
    id: '1',
    user: mockUsers[0],
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=500&fit=crop',
    isViewed: false,
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    expiresAt: new Date(Date.now() + 21 * 60 * 60 * 1000),
    viewers: [],
  },
  {
    id: '2',
    user: mockUsers[1],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=500&fit=crop',
    isViewed: true,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    expiresAt: new Date(Date.now() + 19 * 60 * 60 * 1000),
    viewers: [mockCurrentUser],
  },
  {
    id: '3',
    user: mockUsers[2],
    image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=500&fit=crop',
    isViewed: false,
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    expiresAt: new Date(Date.now() + 23 * 60 * 60 * 1000),
    viewers: [],
  },
  {
    id: '4',
    user: mockUsers[3],
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=500&fit=crop',
    isViewed: false,
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    expiresAt: new Date(Date.now() + 23.5 * 60 * 60 * 1000),
    viewers: [],
  },
];

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    user: mockUsers[0],
    content: 'liked your post',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    isRead: false,
    postId: '2',
  },
  {
    id: '2',
    type: 'comment',
    user: mockUsers[1],
    content: 'commented on your post',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isRead: false,
    postId: '3',
  },
  {
    id: '3',
    type: 'friend_request',
    user: mockUsers[3],
    content: 'sent you a friend request',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: '4',
    type: 'share',
    user: mockUsers[2],
    content: 'shared your post',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    isRead: false,
    postId: '1',
  },
  {
    id: '5',
    type: 'story_view',
    user: mockUsers[1],
    content: 'viewed your story',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    isRead: true,
    storyId: '1',
  },
];

const mockFriendRequests: FriendRequest[] = [
  {
    id: '1',
    from: {
      id: '5',
      name: 'Jessica Wilson',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    },
    to: mockCurrentUser,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'pending',
    mutualFriends: 5,
  },
  {
    id: '2',
    from: {
      id: '6',
      name: 'David Brown',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    },
    to: mockCurrentUser,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    status: 'pending',
    mutualFriends: 12,
  },
];

const mockTrendingTopics: TrendingTopic[] = [
  { id: '1', title: '#TechNews', category: 'Technology', postsCount: 12500, isRising: true },
  { id: '2', title: '#Photography', category: 'Arts', postsCount: 8200, isRising: false },
  { id: '3', title: '#Travel', category: 'Lifestyle', postsCount: 15700, isRising: true },
  { id: '4', title: '#Food', category: 'Lifestyle', postsCount: 22100, isRising: false },
  { id: '5', title: '#Fitness', category: 'Health', postsCount: 9800, isRising: true },
  { id: '6', title: '#AI', category: 'Technology', postsCount: 18900, isRising: true },
];

const mockReels: VideoReel[] = [
  {
    id: '1',
    user: mockUsers[0],
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop',
    title: 'Amazing sunset timelapse',
    description: 'Captured this beautiful sunset from my rooftop! 🌅 #sunset #photography #nature',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: 1240,
    comments: [],
    shares: 89,
    views: 15600,
    isLiked: false,
    hashtags: ['#sunset', '#photography', '#nature'],
    music: {
      title: 'Chill Vibes',
      artist: 'Lo-Fi Beats',
      url: '',
    },
  },
];

const defaultSettings: AppSettings = {
  theme: 'light',
  notifications: {
    likes: true,
    comments: true,
    friendRequests: true,
    mentions: true,
    stories: true,
  },
  privacy: {
    profileVisibility: 'public',
    postVisibility: 'friends',
    storyVisibility: 'friends',
  },
  language: 'en',
};

export const useSocialStore = create<SocialState>((set, get) => ({
  posts: mockPosts,
  stories: mockStories,
  notifications: mockNotifications,
  friendRequests: mockFriendRequests,
  reels: mockReels,
  trendingTopics: mockTrendingTopics,
  searchResults: [],
  currentUser: mockCurrentUser,
  settings: defaultSettings,
  friends: mockUsers.slice(0, 3),

  // Post actions
  toggleLike: (postId: string) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      ),
    })),

  addComment: (postId: string, content: string) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: Date.now().toString(),
                  user: state.currentUser,
                  content,
                  timestamp: new Date(),
                  likes: 0,
                  isLiked: false,
                },
              ],
            }
          : post
      ),
    })),

  toggleCommentLike: (postId: string, commentId: string) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.map((comment) =>
                comment.id === commentId
                  ? {
                      ...comment,
                      isLiked: !comment.isLiked,
                      likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
                    }
                  : comment
              ),
            }
          : post
      ),
    })),

  addPost: (content: string, image?: string, video?: string) =>
    set((state) => ({
      posts: [
        {
          id: Date.now().toString(),
          user: state.currentUser,
          content,
          image,
          video,
          timestamp: new Date(),
          likes: 0,
          shares: 0,
          isLiked: false,
          type: video ? 'video' : image ? 'image' : 'text',
          comments: [],
        },
        ...state.posts,
      ],
    })),

  sharePost: (postId: string) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              shares: post.shares + 1,
              isShared: true,
            }
          : post
      ),
    })),

  // Story actions
  viewStory: (storyId: string) =>
    set((state) => ({
      stories: state.stories.map((story) =>
        story.id === storyId 
          ? { 
              ...story, 
              isViewed: true,
              viewers: story.viewers ? [...story.viewers, state.currentUser] : [state.currentUser]
            } 
          : story
      ),
    })),

  addStory: (image: string, video?: string) =>
    set((state) => ({
      stories: [
        {
          id: Date.now().toString(),
          user: state.currentUser,
          image,
          video,
          isViewed: false,
          timestamp: new Date(),
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
          viewers: [],
        },
        ...state.stories,
      ],
    })),

  // Notification actions
  markNotificationRead: (notificationId: string) =>
    set((state) => ({
      notifications: state.notifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, isRead: true }
          : notification
      ),
    })),

  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((notification) => ({
        ...notification,
        isRead: true,
      })),
    })),

  // Friend actions
  sendFriendRequest: (userId: string) =>
    set((state) => {
      const targetUser = mockUsers.find(user => user.id === userId);
      if (!targetUser) return state;
      
      return {
        friendRequests: [
          ...state.friendRequests,
          {
            id: Date.now().toString(),
            from: state.currentUser,
            to: targetUser,
            timestamp: new Date(),
            status: 'pending',
            mutualFriends: Math.floor(Math.random() * 20),
          },
        ],
      };
    }),

  acceptFriendRequest: (requestId: string) =>
    set((state) => {
      const request = state.friendRequests.find(req => req.id === requestId);
      if (!request) return state;
      
      return {
        friendRequests: state.friendRequests.map(req =>
          req.id === requestId ? { ...req, status: 'accepted' } : req
        ),
        friends: [...state.friends, request.from],
      };
    }),

  declineFriendRequest: (requestId: string) =>
    set((state) => ({
      friendRequests: state.friendRequests.map(req =>
        req.id === requestId ? { ...req, status: 'declined' } : req
      ),
    })),

  removeFriend: (userId: string) =>
    set((state) => ({
      friends: state.friends.filter(friend => friend.id !== userId),
    })),

  // Search actions
  search: (query: string) =>
    set((state) => {
      if (!query.trim()) {
        return { searchResults: [] };
      }
      
      const results: SearchResult[] = [];
      
      // Search users
      mockUsers.forEach(user => {
        if (user.name.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            id: user.id,
            type: 'user',
            title: user.name,
            subtitle: user.bio || `${user.friendsCount} friends`,
            image: user.avatar,
            data: user,
          });
        }
      });
      
      // Search hashtags
      state.trendingTopics.forEach(topic => {
        if (topic.title.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            id: topic.id,
            type: 'hashtag',
            title: topic.title,
            subtitle: `${topic.postsCount} posts`,
            data: topic,
          });
        }
      });
      
      // Search posts
      state.posts.forEach(post => {
        if (post.content.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            id: post.id,
            type: 'post',
            title: post.content.substring(0, 50) + '...',
            subtitle: `by ${post.user.name}`,
            image: post.image,
            data: post,
          });
        }
      });
      
      return { searchResults: results };
    }),

  clearSearch: () =>
    set(() => ({ searchResults: [] })),

  // Settings actions
  updateSettings: (newSettings: Partial<AppSettings>) =>
    set((state) => ({
      settings: { ...state.settings, ...newSettings },
    })),

  toggleTheme: () =>
    set((state) => ({
      settings: {
        ...state.settings,
        theme: state.settings.theme === 'light' ? 'dark' : 'light',
      },
    })),
}));