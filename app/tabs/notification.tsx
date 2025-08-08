import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
} from 'react-native';
import { Stack } from 'expo-router';
import { Heart, MessageCircle, UserPlus, AtSign, Share, Eye, Check, X } from 'lucide-react-native';
import { useSocialStore } from '@/store/social-store';
import { FriendRequest } from '@/types';

export default function NotificationsScreen() {
  const { 
    notifications, 
    friendRequests, 
    markNotificationRead, 
    markAllNotificationsRead,
    acceptFriendRequest,
    declineFriendRequest 
  } = useSocialStore();
  const [activeTab, setActiveTab] = useState<'all' | 'requests'>('all');
  
  const pendingRequests = friendRequests.filter(req => req.status === 'pending');

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart size={16} color="#E4405F" fill="#E4405F" />;
      case 'comment':
        return <MessageCircle size={16} color="#1877F2" />;
      case 'friend_request':
        return <UserPlus size={16} color="#42B883" />;
      case 'mention':
        return <AtSign size={16} color="#F7B928" />;
      case 'share':
        return <Share size={16} color="#00C851" />;
      case 'story_view':
        return <Eye size={16} color="#9C27B0" />;
      default:
        return <Heart size={16} color="#65676B" />;
    }
  };

  const handleAcceptRequest = (requestId: string) => {
    acceptFriendRequest(requestId);
  };

  const handleDeclineRequest = (requestId: string) => {
    declineFriendRequest(requestId);
  };

  const renderFriendRequest = ({ item }: { item: FriendRequest }) => (
    <View style={styles.friendRequestItem}>
      <Image source={{ uri: item.from.avatar }} style={styles.requestAvatar} />
      <View style={styles.requestContent}>
        <Text style={styles.requestText}>
          <Text style={styles.userName}>{item.from.name}</Text>
          {' sent you a friend request'}
        </Text>
        {item.mutualFriends && item.mutualFriends > 0 && (
          <Text style={styles.mutualFriends}>
            {item.mutualFriends} mutual friends
          </Text>
        )}
        <Text style={styles.timestamp}>{formatTime(item.timestamp)}</Text>
        
        <View style={styles.requestActions}>
          <TouchableOpacity 
            style={styles.acceptButton}
            onPress={() => handleAcceptRequest(item.id)}
          >
            <Text style={styles.acceptButtonText}>Accept</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.declineButton}
            onPress={() => handleDeclineRequest(item.id)}
          >
            <Text style={styles.declineButtonText}>Decline</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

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

  const handleNotificationPress = (notificationId: string) => {
    markNotificationRead(notificationId);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Notifications',
          headerStyle: { backgroundColor: '#1877F2' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          headerRight: () => (
            <TouchableOpacity 
              style={styles.headerButton}
              onPress={markAllNotificationsRead}
            >
              <Check size={20} color="#FFFFFF" />
            </TouchableOpacity>
          ),
        }}
      />
      
      <View style={styles.container}>
        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'all' && styles.activeTab]}
            onPress={() => setActiveTab('all')}
          >
            <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>
              All
            </Text>
            {notifications.filter(n => !n.isRead).length > 0 && (
              <View style={styles.tabBadge}>
                <Text style={styles.tabBadgeText}>
                  {notifications.filter(n => !n.isRead).length}
                </Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'requests' && styles.activeTab]}
            onPress={() => setActiveTab('requests')}
          >
            <Text style={[styles.tabText, activeTab === 'requests' && styles.activeTabText]}>
              Requests
            </Text>
            {pendingRequests.length > 0 && (
              <View style={styles.tabBadge}>
                <Text style={styles.tabBadgeText}>{pendingRequests.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {activeTab === 'all' ? (
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {notifications.map((notification) => (
              <TouchableOpacity
                key={notification.id}
                style={[
                  styles.notificationItem,
                  !notification.isRead && styles.unreadNotification,
                ]}
                onPress={() => handleNotificationPress(notification.id)}
              >
                <View style={styles.avatarContainer}>
                  <Image source={{ uri: notification.user.avatar }} style={styles.avatar} />
                  <View style={styles.notificationIcon}>
                    {getNotificationIcon(notification.type)}
                  </View>
                </View>
                
                <View style={styles.notificationContent}>
                  <Text style={styles.notificationText}>
                    <Text style={styles.userName}>{notification.user.name}</Text>
                    {' '}
                    {notification.content}
                  </Text>
                  <Text style={styles.timestamp}>{formatTime(notification.timestamp)}</Text>
                </View>
                
                {!notification.isRead && <View style={styles.unreadDot} />}
              </TouchableOpacity>
            ))}
            
            {notifications.length === 0 && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>No notifications yet</Text>
                <Text style={styles.emptyStateSubtext}>
                  When you get notifications, they&apos;ll show up here
                </Text>
              </View>
            )}
          </ScrollView>
        ) : (
          <FlatList
            data={pendingRequests}
            renderItem={renderFriendRequest}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            style={styles.scrollView}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>No friend requests</Text>
                <Text style={styles.emptyStateSubtext}>
                  Friend requests will appear here
                </Text>
              </View>
            }
          />
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  scrollView: {
    flex: 1,
  },
  notificationItem: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  unreadNotification: {
    backgroundColor: '#E7F3FF',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  notificationIcon: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  notificationContent: {
    flex: 1,
  },
  notificationText: {
    fontSize: 15,
    color: '#050505',
    lineHeight: 20,
    marginBottom: 4,
  },
  userName: {
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 13,
    color: '#65676B',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1877F2',
    marginLeft: 12,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#050505',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    fontSize: 15,
    color: '#65676B',
    textAlign: 'center',
    lineHeight: 20,
  },
  headerButton: {
    padding: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#1877F2',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#65676B',
  },
  activeTabText: {
    color: '#1877F2',
  },
  tabBadge: {
    backgroundColor: '#E4405F',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
    minWidth: 20,
    alignItems: 'center',
  },
  tabBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  friendRequestItem: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  requestAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  requestContent: {
    flex: 1,
  },
  requestText: {
    fontSize: 15,
    color: '#050505',
    lineHeight: 20,
    marginBottom: 4,
  },
  mutualFriends: {
    fontSize: 13,
    color: '#65676B',
    marginBottom: 8,
  },
  requestActions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 12,
  },
  acceptButton: {
    backgroundColor: '#1877F2',
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  acceptButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  declineButton: {
    backgroundColor: '#E4E6EA',
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  declineButtonText: {
    color: '#050505',
    fontSize: 14,
    fontWeight: '600',
  },
});