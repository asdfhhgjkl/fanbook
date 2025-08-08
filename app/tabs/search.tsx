import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
} from 'react-native';
import { Stack } from 'expo-router';
import { Search, TrendingUp, Users, MapPin, Hash, FileText, X } from 'lucide-react-native';
import { useSocialStore } from '@/store/social-store';
import { SearchResult } from '@/types';

const suggestedPeople = [
  {
    id: '1',
    name: 'Jessica Wilson',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    mutualFriends: 5,
  },
  {
    id: '2',
    name: 'David Brown',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    mutualFriends: 12,
  },
  {
    id: '3',
    name: 'Lisa Garcia',
    avatar: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face',
    mutualFriends: 3,
  },
];

export default function SearchScreen() {
  const { trendingTopics, searchResults, search, clearSearch, sendFriendRequest } = useSocialStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      const timeoutId = setTimeout(() => {
        search(searchQuery);
        setIsSearching(false);
      }, 300);
      return () => clearTimeout(timeoutId);
    } else {
      clearSearch();
      setIsSearching(false);
    }
  }, [searchQuery, search, clearSearch]);

  const handleClearSearch = () => {
    setSearchQuery('');
    clearSearch();
  };

  const getSearchIcon = (type: string) => {
    switch (type) {
      case 'user':
        return <Users size={20} color="#65676B" />;
      case 'hashtag':
        return <Hash size={20} color="#65676B" />;
      case 'post':
        return <FileText size={20} color="#65676B" />;
      default:
        return <Search size={20} color="#65676B" />;
    }
  };

  const handleAddFriend = (userId: string) => {
    sendFriendRequest(userId);
  };

  const renderSearchResult = ({ item }: { item: SearchResult }) => (
    <TouchableOpacity style={styles.searchResultItem}>
      <View style={styles.searchResultIcon}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.searchResultImage} />
        ) : (
          getSearchIcon(item.type)
        )}
      </View>
      <View style={styles.searchResultContent}>
        <Text style={styles.searchResultTitle}>{item.title}</Text>
        {item.subtitle && (
          <Text style={styles.searchResultSubtitle}>{item.subtitle}</Text>
        )}
      </View>
      {item.type === 'user' && (
        <TouchableOpacity 
          style={styles.addFriendButton}
          onPress={() => handleAddFriend(item.id)}
        >
          <Text style={styles.addFriendText}>Add</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Search',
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
              placeholder="Search Facebook"
              placeholderTextColor="#65676B"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={handleClearSearch} style={styles.clearButton}>
                <X size={20} color="#65676B" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {searchQuery.length > 0 ? (
          <View style={styles.searchResultsContainer}>
            {isSearching ? (
              <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Searching...</Text>
              </View>
            ) : searchResults.length > 0 ? (
              <FlatList
                data={searchResults}
                renderItem={renderSearchResult}
                keyExtractor={(item) => `${item.type}-${item.id}`}
                showsVerticalScrollIndicator={false}
                style={styles.searchResultsList}
              />
            ) : (
              <View style={styles.noResultsContainer}>
                <Text style={styles.noResultsText}>No results found</Text>
                <Text style={styles.noResultsSubtext}>
                  Try searching for people, hashtags, or posts
                </Text>
              </View>
            )}
          </View>
        ) : (
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {/* Trending */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <TrendingUp size={20} color="#1877F2" />
                <Text style={styles.sectionTitle}>Trending</Text>
              </View>
              {trendingTopics.map((topic) => (
                <TouchableOpacity key={topic.id} style={styles.trendingItem}>
                  <View style={styles.trendingContent}>
                    <Text style={styles.trendingTitle}>{topic.title}</Text>
                    <Text style={styles.trendingPosts}>
                      {topic.postsCount.toLocaleString()} posts
                    </Text>
                  </View>
                  {topic.isRising && (
                    <View style={styles.risingBadge}>
                      <TrendingUp size={12} color="#E4405F" />
                      <Text style={styles.risingText}>Rising</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* People You May Know */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Users size={20} color="#1877F2" />
                <Text style={styles.sectionTitle}>People You May Know</Text>
              </View>
              {suggestedPeople.map((person) => (
                <View key={person.id} style={styles.personItem}>
                  <Image source={{ uri: person.avatar }} style={styles.personAvatar} />
                  <View style={styles.personInfo}>
                    <Text style={styles.personName}>{person.name}</Text>
                    <Text style={styles.mutualFriends}>
                      {person.mutualFriends} mutual friends
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.addFriendButton}
                    onPress={() => handleAddFriend(person.id)}
                  >
                    <Text style={styles.addFriendText}>Add Friend</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            {/* Nearby Places */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <MapPin size={20} color="#1877F2" />
                <Text style={styles.sectionTitle}>Nearby Places</Text>
              </View>
              <TouchableOpacity style={styles.nearbyItem}>
                <Text style={styles.nearbyName}>Central Park</Text>
                <Text style={styles.nearbyDistance}>0.5 miles away</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.nearbyItem}>
                <Text style={styles.nearbyName}>Starbucks Coffee</Text>
                <Text style={styles.nearbyDistance}>0.2 miles away</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.nearbyItem}>
                <Text style={styles.nearbyName}>The Art Museum</Text>
                <Text style={styles.nearbyDistance}>1.2 miles away</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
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
  clearButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
    paddingVertical: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#050505',
    marginLeft: 12,
  },
  trendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F5',
  },
  trendingContent: {
    flex: 1,
  },
  trendingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#050505',
    marginBottom: 4,
  },
  trendingPosts: {
    fontSize: 14,
    color: '#65676B',
  },
  personItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F5',
  },
  personAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  personInfo: {
    flex: 1,
  },
  personName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#050505',
    marginBottom: 4,
  },
  mutualFriends: {
    fontSize: 14,
    color: '#65676B',
  },
  addFriendButton: {
    backgroundColor: '#1877F2',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addFriendText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  nearbyItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F5',
  },
  nearbyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#050505',
    marginBottom: 4,
  },
  nearbyDistance: {
    fontSize: 14,
    color: '#65676B',
  },
  risingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE8E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  risingText: {
    fontSize: 12,
    color: '#E4405F',
    fontWeight: '600',
    marginLeft: 4,
  },
  searchResultsContainer: {
    flex: 1,
  },
  searchResultsList: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F5',
  },
  searchResultIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F2F5',
    marginRight: 12,
  },
  searchResultImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  searchResultContent: {
    flex: 1,
  },
  searchResultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#050505',
    marginBottom: 2,
  },
  searchResultSubtitle: {
    fontSize: 14,
    color: '#65676B',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#65676B',
  },
  noResultsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    paddingHorizontal: 32,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#050505',
    marginBottom: 8,
    textAlign: 'center',
  },
  noResultsSubtext: {
    fontSize: 15,
    color: '#65676B',
    textAlign: 'center',
    lineHeight: 20,
  },
});