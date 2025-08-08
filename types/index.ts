export interface User {
  id: string;
  name: string;
  avatar: string;
  isOnline?: boolean;
  bio?: string;
  location?: string;
  joinDate?: Date;
  friendsCount?: number;
  postsCount?: number;
  photosCount?: number;
  coverPhoto?: string;
}

export interface Post {
  id: string;
  user: User;
  content: string;
  image?: string;
  video?: string;
  timestamp: Date;
  likes: number;
  comments: Comment[];
  shares: number;
  isLiked: boolean;
  isShared?: boolean;
  type?: 'text' | 'image' | 'video' | 'reel';
  hashtags?: string[];
  location?: string;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  timestamp: Date;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
}

export interface Story {
  id: string;
  user: User;
  image: string;
  video?: string;
  isViewed: boolean;
  timestamp: Date;
  expiresAt: Date;
  viewers?: User[];
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'friend_request' | 'mention' | 'share' | 'story_view' | 'tag';
  user: User;
  content: string;
  timestamp: Date;
  isRead: boolean;
  postId?: string;
  storyId?: string;
}

export interface FriendRequest {
  id: string;
  from: User;
  to: User;
  timestamp: Date;
  status: 'pending' | 'accepted' | 'declined';
  mutualFriends?: number;
}

export interface Friendship {
  id: string;
  user1: User;
  user2: User;
  timestamp: Date;
  status: 'active' | 'blocked';
}

export interface VideoReel {
  id: string;
  user: User;
  video: string;
  thumbnail: string;
  title: string;
  description?: string;
  timestamp: Date;
  likes: number;
  comments: Comment[];
  shares: number;
  views: number;
  isLiked: boolean;
  hashtags?: string[];
  music?: {
    title: string;
    artist: string;
    url: string;
  };
}

export interface SearchResult {
  id: string;
  type: 'user' | 'post' | 'page' | 'hashtag' | 'location';
  title: string;
  subtitle?: string;
  image?: string;
  data: any;
}

export interface TrendingTopic {
  id: string;
  title: string;
  category: string;
  postsCount: number;
  isRising?: boolean;
}

export interface MarketplaceItem {
  id: string;
  seller: User;
  title: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  category: string;
  condition: 'new' | 'like_new' | 'good' | 'fair' | 'poor';
  location: string;
  timestamp: Date;
  isAvailable: boolean;
  views: number;
  saves: number;
  isSaved: boolean;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  coverPhoto: string;
  avatar?: string;
  memberCount: number;
  privacy: 'public' | 'private' | 'closed';
  category: string;
  admins: User[];
  members: User[];
  posts: Post[];
  rules?: string[];
  createdAt: Date;
  isJoined: boolean;
  isPending?: boolean;
}

export interface Event {
  id: string;
  organizer: User;
  title: string;
  description: string;
  coverPhoto: string;
  startDate: Date;
  endDate?: Date;
  location: string;
  address?: string;
  category: string;
  privacy: 'public' | 'private';
  attendees: User[];
  interested: User[];
  going: User[];
  maxAttendees?: number;
  ticketPrice?: number;
  isAttending: 'going' | 'interested' | 'not_going' | null;
  createdAt: Date;
}

export interface Page {
  id: string;
  name: string;
  category: string;
  description: string;
  avatar: string;
  coverPhoto: string;
  followers: number;
  likes: number;
  posts: Post[];
  isFollowing: boolean;
  isLiked: boolean;
  website?: string;
  phone?: string;
  email?: string;
  address?: string;
  hours?: { [key: string]: string };
  rating?: number;
  reviews?: Review[];
  createdAt: Date;
}

export interface Review {
  id: string;
  user: User;
  rating: number;
  comment: string;
  timestamp: Date;
  helpful: number;
}

export interface Message {
  id: string;
  sender: User;
  recipient: User;
  content: string;
  timestamp: Date;
  isRead: boolean;
  type: 'text' | 'image' | 'video' | 'audio' | 'file';
  attachment?: string;
}

export interface Chat {
  id: string;
  participants: User[];
  messages: Message[];
  lastMessage?: Message;
  isGroup: boolean;
  groupName?: string;
  groupAvatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SavedItem {
  id: string;
  user: User;
  itemType: 'post' | 'video' | 'article' | 'event' | 'marketplace';
  itemId: string;
  item: any;
  collection?: string;
  timestamp: Date;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'auto';
  notifications: {
    likes: boolean;
    comments: boolean;
    friendRequests: boolean;
    mentions: boolean;
    stories: boolean;
    messages: boolean;
    events: boolean;
    marketplace: boolean;
  };
  privacy: {
    profileVisibility: 'public' | 'friends' | 'private';
    postVisibility: 'public' | 'friends' | 'private';
    storyVisibility: 'public' | 'friends' | 'private';
    messageRequests: 'everyone' | 'friends' | 'no_one';
  };
  language: string;
}