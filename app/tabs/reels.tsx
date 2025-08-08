import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Stack } from 'expo-router';
import { Heart, MessageCircle, Share, MoreVertical, Music, Play, Pause } from 'lucide-react-native';
import { useSocialStore } from '@/store/social-store';
import { VideoReel } from '@/types';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const mockReels: VideoReel[] = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    },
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
  {
    id: '2',
    user: {
      id: '2',
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=600&fit=crop',
    title: 'Cooking pasta like a pro',
    description: 'Quick and easy pasta recipe that anyone can make! 🍝 #cooking #pasta #recipe',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    likes: 890,
    comments: [],
    shares: 45,
    views: 8900,
    isLiked: true,
    hashtags: ['#cooking', '#pasta', '#recipe'],
    music: {
      title: 'Kitchen Beats',
      artist: 'Cooking Sounds',
      url: '',
    },
  },
  {
    id: '3',
    user: {
      id: '3',
      name: 'Emma Davis',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    },
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=600&fit=crop',
    title: 'Dance challenge',
    description: 'Join the #DanceChallenge trend! Can you do this move? 💃 #dance #challenge #trending',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: 2340,
    comments: [],
    shares: 156,
    views: 23400,
    isLiked: false,
    hashtags: ['#dance', '#challenge', '#trending'],
    music: {
      title: 'Dance Hit 2024',
      artist: 'DJ Remix',
      url: '',
    },
  },
];

interface ReelItemProps {
  reel: VideoReel;
  isActive: boolean;
}

function ReelItem({ reel, isActive }: ReelItemProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(reel.isLiked);
  const [likes, setLikes] = useState(reel.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const formatCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <View style={styles.reelContainer}>
      {/* Video/Thumbnail */}
      <View style={styles.videoContainer}>
        <Image source={{ uri: reel.thumbnail }} style={styles.video} />
        
        {/* Play/Pause Button */}
        <TouchableOpacity 
          style={styles.playButton}
          onPress={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? (
            <Pause size={40} color="#FFFFFF" fill="#FFFFFF" />
          ) : (
            <Play size={40} color="#FFFFFF" fill="#FFFFFF" />
          )}
        </TouchableOpacity>
      </View>

      {/* Right Side Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
          <Heart 
            size={28} 
            color={isLiked ? '#E4405F' : '#FFFFFF'} 
            fill={isLiked ? '#E4405F' : 'none'}
          />
          <Text style={styles.actionText}>{formatCount(likes)}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <MessageCircle size={28} color="#FFFFFF" />
          <Text style={styles.actionText}>{formatCount(reel.comments.length)}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Share size={28} color="#FFFFFF" />
          <Text style={styles.actionText}>{formatCount(reel.shares)}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <MoreVertical size={28} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Profile Avatar */}
        <View style={styles.profileContainer}>
          <Image source={{ uri: reel.user.avatar }} style={styles.profileAvatar} />
          <View style={styles.followButton}>
            <Text style={styles.followButtonText}>+</Text>
          </View>
        </View>
      </View>

      {/* Bottom Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.username}>@{reel.user.name.toLowerCase().replace(' ', '')}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {reel.description}
        </Text>
        
        {/* Music Info */}
        {reel.music && (
          <View style={styles.musicContainer}>
            <Music size={16} color="#FFFFFF" />
            <Text style={styles.musicText} numberOfLines={1}>
              {reel.music.title} • {reel.music.artist}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

export default function ReelsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: any) => {
    const { contentOffset } = event.nativeEvent;
    const index = Math.round(contentOffset.y / screenHeight);
    setCurrentIndex(index);
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      
      <View style={styles.container}>
        <ScrollView
          ref={scrollViewRef}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          onMomentumScrollEnd={handleScroll}
          style={styles.scrollView}
        >
          {mockReels.map((reel, index) => (
            <ReelItem 
              key={reel.id} 
              reel={reel} 
              isActive={index === currentIndex}
            />
          ))}
        </ScrollView>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Reels</Text>
          <TouchableOpacity style={styles.cameraButton}>
            <Text style={styles.cameraButtonText}>📷</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  cameraButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraButtonText: {
    fontSize: 20,
  },
  reelContainer: {
    width: screenWidth,
    height: screenHeight,
    position: 'relative',
  },
  videoContainer: {
    flex: 1,
    position: 'relative',
  },
  video: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsContainer: {
    position: 'absolute',
    right: 16,
    bottom: 100,
    alignItems: 'center',
  },
  actionButton: {
    alignItems: 'center',
    marginBottom: 24,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  profileContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  followButton: {
    position: 'absolute',
    bottom: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E4405F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  followButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoContainer: {
    position: 'absolute',
    bottom: 100,
    left: 16,
    right: 80,
  },
  username: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  description: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
    marginBottom: 12,
  },
  musicContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  musicText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginLeft: 6,
    flex: 1,
  },
});