import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { Stack } from 'expo-router';
import {
  Users,
  Plus,
  Search,
  Globe,
  Lock,
  Shield,
  TrendingUp,
  Clock,
} from 'lucide-react-native';
import { Group, User } from '@/types';

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  },
  {
    id: '2',
    name: 'Mike Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  },
  {
    id: '3',
    name: 'Emma Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
  },
];

const mockGroups: Group[] = [
  {
    id: '1',
    name: 'Photography Enthusiasts',
    description: 'A community for photographers to share tips, techniques, and showcase their work.',
    coverPhoto: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=200&fit=crop',
    memberCount: 12500,
    privacy: 'public',
    category: 'Arts & Photography',
    admins: [mockUsers[0]],
    members: mockUsers,
    posts: [],
    rules: [
      'Be respectful to all members',
      'No spam or self-promotion without permission',
      'Share constructive feedback only',
      'Credit original photographers when sharing work',
    ],
    createdAt: new Date('2022-03-15'),
    isJoined: true,
  },
  {
    id: '2',
    name: 'Local Food Lovers',
    description: 'Discover the best restaurants, cafes, and food spots in our city!',
    coverPhoto: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=200&fit=crop',
    memberCount: 8900,
    privacy: 'public',
    category: 'Food & Dining',
    admins: [mockUsers[1]],
    members: mockUsers,
    posts: [],
    createdAt: new Date('2021-08-20'),
    isJoined: true,
  },
  {
    id: '3',
    name: 'Tech Startup Community',
    description: 'Connect with entrepreneurs, developers, and innovators in the tech space.',
    coverPhoto: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=200&fit=crop',
    memberCount: 15600,
    privacy: 'closed',
    category: 'Business & Technology',
    admins: [mockUsers[2]],
    members: mockUsers,
    posts: [],
    createdAt: new Date('2020-11-10'),
    isJoined: false,
    isPending: true,
  },
  {
    id: '4',
    name: 'Fitness & Wellness',
    description: 'Share workout routines, healthy recipes, and motivate each other on our fitness journey.',
    coverPhoto: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop',
    memberCount: 22100,
    privacy: 'public',
    category: 'Health & Fitness',
    admins: [mockUsers[0], mockUsers[1]],
    members: mockUsers,
    posts: [],
    createdAt: new Date('2021-01-05'),
    isJoined: false,
  },
  {
    id: '5',
    name: 'Book Club Central',
    description: 'Monthly book discussions, recommendations, and literary conversations.',
    coverPhoto: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop',
    memberCount: 5400,
    privacy: 'private',
    category: 'Books & Literature',
    admins: [mockUsers[2]],
    members: mockUsers,
    posts: [],
    createdAt: new Date('2022-06-12'),
    isJoined: false,
  },
];

const categories = [
  { id: 'all', name: 'All Groups', icon: <Users size={20} color="#1877F2" /> },
  { id: 'joined', name: 'Your Groups', icon: <Users size={20} color="#42B883" /> },
  { id: 'discover', name: 'Discover', icon: <Search size={20} color="#FF6B35" /> },
  { id: 'trending', name: 'Trending', icon: <TrendingUp size={20} color="#E74C3C" /> },
];

interface GroupCardProps {
  group: Group;
  onPress: () => void;
  onJoin: () => void;
}

const GroupCard: React.FC<GroupCardProps> = ({ group, onPress, onJoin }) => {
  const getPrivacyIcon = () => {
    switch (group.privacy) {
      case 'public':
        return <Globe size={14} color="#65676B" />;
      case 'closed':
        return <Lock size={14} color="#65676B" />;
      case 'private':
        return <Shield size={14} color="#65676B" />;
      default:
        return <Globe size={14} color="#65676B" />;
    }
  };

  const getJoinButtonText = () => {
    if (group.isJoined) return 'Joined';
    if (group.isPending) return 'Pending';
    return 'Join';
  };

  const getJoinButtonStyle = () => {
    if (group.isJoined) return [styles.joinButton, styles.joinedButton];
    if (group.isPending) return [styles.joinButton, styles.pendingButton];
    return styles.joinButton;
  };

  return (
    <TouchableOpacity style={styles.groupCard} onPress={onPress}>
      <Image source={{ uri: group.coverPhoto }} style={styles.groupCover} />
      
      <View style={styles.groupContent}>
        <View style={styles.groupHeader}>
          <Text style={styles.groupName} numberOfLines={2}>{group.name}</Text>
          <View style={styles.groupMeta}>
            <View style={styles.privacyContainer}>
              {getPrivacyIcon()}
              <Text style={styles.privacyText}>{group.privacy}</Text>
            </View>
            <Text style={styles.memberCount}>{group.memberCount.toLocaleString()} members</Text>
          </View>
        </View>
        
        <Text style={styles.groupDescription} numberOfLines={2}>
          {group.description}
        </Text>
        
        <View style={styles.groupFooter}>
          <View style={styles.categoryContainer}>
            <Text style={styles.groupCategoryText}>{group.category}</Text>
          </View>
          
          <TouchableOpacity style={getJoinButtonStyle()} onPress={onJoin}>
            <Text style={[
              styles.joinButtonText,
              group.isJoined && styles.joinedButtonText,
              group.isPending && styles.pendingButtonText,
            ]}>
              {getJoinButtonText()}
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.recentActivity}>
          <Clock size={12} color="#65676B" />
          <Text style={styles.activityText}>
            Active {Math.floor(Math.random() * 24)} hours ago
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function GroupsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [groups, setGroups] = useState<Group[]>(mockGroups);

  const handleJoinGroup = (groupId: string) => {
    setGroups(prevGroups =>
      prevGroups.map(group => {
        if (group.id === groupId) {
          if (group.isJoined) {
            return { ...group, isJoined: false, memberCount: group.memberCount - 1 };
          } else if (group.privacy === 'private' || group.privacy === 'closed') {
            return { ...group, isPending: true };
          } else {
            return { ...group, isJoined: true, memberCount: group.memberCount + 1 };
          }
        }
        return group;
      })
    );
  };

  const filteredGroups = groups.filter(group => {
    switch (selectedCategory) {
      case 'joined':
        return group.isJoined;
      case 'discover':
        return !group.isJoined && !group.isPending;
      case 'trending':
        return group.memberCount > 10000;
      default:
        return true;
    }
  });

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Groups',
          headerStyle: { backgroundColor: '#1877F2' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
          headerRight: () => (
            <TouchableOpacity style={styles.headerButton}>
              <Plus size={24} color="#FFFFFF" />
            </TouchableOpacity>
          ),
        }}
      />
      
      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              selectedCategory === category.id && styles.selectedCategoryButton,
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            {React.cloneElement(category.icon, {
              color: selectedCategory === category.id ? '#FFFFFF' : '#1877F2',
            })}
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category.id && styles.selectedCategoryText,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Groups List */}
      <FlatList
        data={filteredGroups}
        renderItem={({ item }) => (
          <GroupCard
            group={item}
            onPress={() => console.log('View group:', item.name)}
            onJoin={() => handleJoinGroup(item.id)}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.groupsContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  headerButton: {
    marginRight: 16,
  },
  categoriesContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  categoriesContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#F0F2F5',
  },
  selectedCategoryButton: {
    backgroundColor: '#1877F2',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1877F2',
    marginLeft: 6,
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  groupsContainer: {
    padding: 16,
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  groupCover: {
    width: '100%',
    height: 120,
    backgroundColor: '#F0F2F5',
  },
  groupContent: {
    padding: 16,
  },
  groupHeader: {
    marginBottom: 8,
  },
  groupName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1E21',
    marginBottom: 4,
  },
  groupMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  privacyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  privacyText: {
    fontSize: 12,
    color: '#65676B',
    marginLeft: 4,
    textTransform: 'capitalize',
  },
  memberCount: {
    fontSize: 12,
    color: '#65676B',
  },
  groupDescription: {
    fontSize: 14,
    color: '#65676B',
    lineHeight: 18,
    marginBottom: 12,
  },
  groupFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryContainer: {
    backgroundColor: '#E7F3FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  groupCategoryText: {
    fontSize: 11,
    color: '#1877F2',
    fontWeight: '600',
  },
  joinButton: {
    backgroundColor: '#1877F2',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
  },
  joinedButton: {
    backgroundColor: '#E4E6EA',
  },
  pendingButton: {
    backgroundColor: '#FFF3CD',
    borderWidth: 1,
    borderColor: '#FFEAA7',
  },
  joinButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  joinedButtonText: {
    color: '#65676B',
  },
  pendingButtonText: {
    color: '#856404',
  },
  recentActivity: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityText: {
    fontSize: 11,
    color: '#65676B',
    marginLeft: 4,
  },
});