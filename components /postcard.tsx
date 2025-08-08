import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Animated,
} from 'react-native';
import { Heart, MessageCircle, Share, MoreHorizontal } from 'lucide-react-native';
import { Post } from '@/types';
import { useSocialStore } from '@/store/social-store';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const { toggleLike, addComment, sharePost } = useSocialStore();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [likeAnimation] = useState(new Animated.Value(1));

  const handleLike = () => {
    toggleLike(post.id);
    
    Animated.sequence([
      Animated.timing(likeAnimation, {
        toValue: 1.2,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(likeAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleComment = () => {
    if (commentText.trim()) {
      addComment(post.id, commentText.trim());
      setCommentText('');
    }
  };

  const handleShare = () => {
    sharePost(post.id);
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) {
      const minutes = Math.floor(diff / (1000 * 60));
      return `${minutes}m`;
    } else if (hours < 24) {
      return `${hours}h`;
    } else {
      const days = Math.floor(hours / 24);
      return `${days}d`;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
          <View>
            <Text style={styles.userName}>{post.user.name}</Text>
            <Text style={styles.timestamp}>{formatTime(post.timestamp)}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <MoreHorizontal size={20} color="#65676B" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <Text style={styles.content}>{post.content}</Text>

      {/* Image */}
      {post.image && (
        <Image source={{ uri: post.image }} style={styles.postImage} />
      )}

      {/* Stats */}
      <View style={styles.stats}>
        <View style={styles.statsLeft}>
          <Text style={styles.statsText}>{post.likes} likes</Text>
          {post.comments.length > 0 && (
            <TouchableOpacity onPress={() => setShowComments(!showComments)}>
              <Text style={styles.statsText}>{post.comments.length} comments</Text>
            </TouchableOpacity>
          )}
        </View>
        {post.shares > 0 && (
          <Text style={styles.statsText}>{post.shares} shares</Text>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
          <Animated.View style={{ transform: [{ scale: likeAnimation }] }}>
            <Heart
              size={20}
              color={post.isLiked ? '#E4405F' : '#65676B'}
              fill={post.isLiked ? '#E4405F' : 'none'}
            />
          </Animated.View>
          <Text style={[styles.actionText, post.isLiked && styles.likedText]}>
            Like
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => setShowComments(!showComments)}
        >
          <MessageCircle size={20} color="#65676B" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
          <Share size={20} color={post.isShared ? '#00C851' : '#65676B'} />
          <Text style={[styles.actionText, post.isShared && styles.sharedText]}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* Comments */}
      {showComments && (
        <View style={styles.commentsSection}>
          {post.comments.map((comment) => (
            <View key={comment.id} style={styles.comment}>
              <Image source={{ uri: comment.user.avatar }} style={styles.commentAvatar} />
              <View style={styles.commentContent}>
                <View style={styles.commentBubble}>
                  <Text style={styles.commentUserName}>{comment.user.name}</Text>
                  <Text style={styles.commentText}>{comment.content}</Text>
                </View>
                <View style={styles.commentActions}>
                  <Text style={styles.commentTime}>{formatTime(comment.timestamp)}</Text>
                  <TouchableOpacity>
                    <Text style={styles.commentAction}>Like</Text>
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Text style={styles.commentAction}>Reply</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}

          {/* Add Comment */}
          <View style={styles.addComment}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' }} style={styles.commentAvatar} />
            <View style={styles.commentInputContainer}>
              <TextInput
                style={styles.commentInput}
                placeholder="Write a comment..."
                value={commentText}
                onChangeText={setCommentText}
                multiline
              />
              {commentText.trim() && (
                <TouchableOpacity onPress={handleComment} style={styles.sendButton}>
                  <Text style={styles.sendButtonText}>Post</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
    paddingVertical: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#050505',
  },
  timestamp: {
    fontSize: 13,
    color: '#65676B',
    marginTop: 2,
  },
  moreButton: {
    padding: 8,
  },
  content: {
    fontSize: 15,
    lineHeight: 20,
    color: '#050505',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
    marginBottom: 12,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  statsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  statsText: {
    fontSize: 13,
    color: '#65676B',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#65676B',
    marginLeft: 6,
  },
  likedText: {
    color: '#E4405F',
  },
  sharedText: {
    color: '#00C851',
  },
  commentsSection: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E4E6EA',
  },
  comment: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  commentContent: {
    flex: 1,
  },
  commentBubble: {
    backgroundColor: '#F0F2F5',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  commentUserName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#050505',
    marginBottom: 2,
  },
  commentText: {
    fontSize: 14,
    color: '#050505',
    lineHeight: 18,
  },
  commentActions: {
    flexDirection: 'row',
    marginTop: 4,
    marginLeft: 12,
  },
  commentTime: {
    fontSize: 12,
    color: '#65676B',
    marginRight: 16,
  },
  commentAction: {
    fontSize: 12,
    fontWeight: '600',
    color: '#65676B',
    marginRight: 16,
  },
  addComment: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'flex-start',
  },
  commentInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F0F2F5',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  commentInput: {
    flex: 1,
    fontSize: 14,
    color: '#050505',
    maxHeight: 100,
  },
  sendButton: {
    marginLeft: 8,
    paddingVertical: 4,
  },
  sendButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1877F2',
  },
});