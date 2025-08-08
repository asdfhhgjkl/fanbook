import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
  FlatList,
} from 'react-native';
import { Stack } from 'expo-router';
import { Search, Users, MessageCircle, MoreVertical, UserMinus } from 'lucide-react-native';
import { useSocialStore } from '@/store/social-store';
import { User } from '@/types';

export default function FriendsScreen() {
  const { friends, removeFriend } = useSocialStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredFriends, setFilteredFriends] = useState < User[] > (friends);
  
  React.useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = friends.filter(friend =>
        friend.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredFriends(filtered);
    } else {
      setFilteredFriends(friends);
    }
  }, [searchQuery, friends]);
  
  const handleRemoveFriend = (friendId: string) => {
    removeFriend(friendId);
  };
  
  const renderFriend = ({ item }: { item: User }) => (
    <View style={styles.friendItem}>
      <Image source={{ uri: item.avatar }} style={styles.friendAvatar} />
      <View style={styles.friendInfo}>
        <Text style={styles.friendName}>{item.name}</Text>
        <Text style={styles.friendBio} numberOfLines={1}>
          {item.bio || `${item.friendsCount} friends`}
        </Text>
        <View style={styles.friendStatus}>
          <View style={[styles.statusDot, { backgroundColor: item.isOnline ? '#42B883' : '#BCC0C4' }]} />
          <Text style={styles.statusText}>
            {item.isOnline ? 'Online' : 'Offline'}
          </Text>
        </View>
      </View>
      <View style={styles.friendActions}>
        <TouchableOpacity style={styles.messageButton}>
          <MessageCircle size={20} color="#1877F2" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreButton}>
          <MoreVertical size={20} color="#65676B" />
        </TouchableOpacity>
      </View>
    </View>
  );
  
  return (
    <>
      <Stack.Screen
        options={{
          title: 'Friends',
          headerStyle: { backgroundColor: '#1877F2' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      
      <View style={styles.container}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color="#65676B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search friends"
              placeholderTextColor="#65676B"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        </View>

        {/* Friends Count */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Users size={20} color="#1877F2" />
            <Text style={styles.statText}>
              {filteredFriends.length} {filteredFriends.length === 1 ? 'Friend' : 'Friends'}
            </Text>
          </View>
          <Text style={styles.onlineCount}>
            {filteredFriends.filter(f => f.isOnline).length} online
          </Text>
        </View>

        {/* Friends List */}
        <FlatList
          data={filteredFriends}
          renderItem={renderFriend}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          style={styles.friendsList}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Users size={48} color="#BCC0C4" />
              <Text style={styles.emptyStateText}>
                {searchQuery ? 'No friends found' : 'No friends yet'}
              </Text>
              <Text style={styles.emptyStateSubtext}>
                {searchQuery 
                  ? 'Try searching with a different name'
                  : 'Start connecting with people to see them here'
                }
              </Text>
            </View>
          }
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  searchContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F2F5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#050505',
    marginLeft: 12,
  },
  statsContainer: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#050505',
    marginLeft: 8,
  },
  onlineCount: {
    fontSize: 14,
    color: '#42B883',
    fontWeight: '500',
  },
  friendsList: {
    flex: 1,
  },
  friendItem: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  friendAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#050505',
    marginBottom: 4,
  },
  friendBio: {
    fontSize: 14,
    color: '#65676B',
    marginBottom: 6,
  },
  friendStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#65676B',
    fontWeight: '500',
  },
  friendActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  messageButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E7F3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F2F5',
    alignItems: 'center',
    justifyContent: 'center',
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
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    fontSize: 15,
    color: '#65676B',
    textAlign: 'center',
    lineHeight: 20,
  },
});