import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  RefreshControl,
} from 'react-native';
import { Stack } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { useSocialStore } from '@/store/social-store';
import PostCard from '@/components/PostCard';
import StoriesSection from '@/components/StoriesSection';
import CreatePostModal from '@/components/CreatePostModal';

export default function HomeScreen() {
  const { posts, currentUser } = useSocialStore();
  const [refreshing, setRefreshing] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };
  
  return (
    <>
      <Stack.Screen
        options={{
          title: 'Facebook',
          headerStyle: { backgroundColor: '#1877F2' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
        }}
      />
      
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        >
          {/* Stories */}
          <StoriesSection />

          {/* Create Post */}
          <TouchableOpacity
            style={styles.createPostContainer}
            onPress={() => setShowCreatePost(true)}
          >
            <Image source={{ uri: currentUser.avatar }} style={styles.createPostAvatar} />
            <Text style={styles.createPostText}>What&apos;s on your mind?</Text>
            <View style={styles.createPostButton}>
              <Plus size={20} color="#1877F2" />
            </View>
          </TouchableOpacity>

          {/* Posts */}
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </ScrollView>

        <CreatePostModal
          visible={showCreatePost}
          onClose={() => setShowCreatePost(false)}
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
  scrollView: {
    flex: 1,
  },
  createPostContainer: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
  },
  createPostAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  createPostText: {
    flex: 1,
    fontSize: 16,
    color: '#65676B',
  },
  createPostButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E7F3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});