import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Plus } from 'lucide-react-native';
import { Story } from '@/types';
import { useSocialStore } from '@/store/social-store';

export default function StoriesSection() {
  const { stories, currentUser, viewStory } = useSocialStore();
  
  const handleStoryPress = (story: Story) => {
    viewStory(story.id);
  };
  
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
        {/* Add Story */}
        <TouchableOpacity style={styles.addStoryContainer}>
          <View style={styles.addStoryImageContainer}>
            <Image source={{ uri: currentUser.avatar }} style={styles.addStoryImage} />
            <View style={styles.addStoryButton}>
              <Plus size={16} color="#FFFFFF" />
            </View>
          </View>
          <Text style={styles.addStoryText}>Your Story</Text>
        </TouchableOpacity>

        {/* Stories */}
        {stories.map((story) => (
          <TouchableOpacity
            key={story.id}
            style={styles.storyContainer}
            onPress={() => handleStoryPress(story)}
          >
            <View style={[styles.storyImageContainer, story.isViewed && styles.viewedStory]}>
              <Image source={{ uri: story.image }} style={styles.storyImage} />
            </View>
            <Text style={styles.storyText} numberOfLines={1}>
              {story.user.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    marginBottom: 8,
  },
  scrollView: {
    paddingHorizontal: 16,
  },
  addStoryContainer: {
    alignItems: 'center',
    marginRight: 12,
    width: 70,
  },
  addStoryImageContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  addStoryImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  addStoryButton: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#1877F2',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  addStoryText: {
    fontSize: 12,
    color: '#050505',
    textAlign: 'center',
    fontWeight: '500',
  },
  storyContainer: {
    alignItems: 'center',
    marginRight: 12,
    width: 70,
  },
  storyImageContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    padding: 2,
    marginBottom: 8,
    background: 'linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)',
    borderWidth: 3,
    borderColor: '#1877F2',
  },
  viewedStory: {
    borderColor: '#BCC0C4',
  },
  storyImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  storyText: {
    fontSize: 12,
    color: '#050505',
    textAlign: 'center',
    fontWeight: '500',
  },
});