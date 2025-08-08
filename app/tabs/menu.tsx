import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  SafeAreaView,
} from 'react-native';
import { Stack, router } from 'expo-router';
import {
  ShoppingBag,
  Users,
  Calendar,
  FileText,
  Play,
  MessageCircle,
  Bookmark,
  Settings,
  HelpCircle,
  Shield,
  Heart,
  Camera,
  MapPin,
  Briefcase,
  GraduationCap,
  Gamepad2,
  TrendingUp,
  Clock,
  Star,
  Globe,
  Zap,
  Gift,
  Music,
  ChevronRight,
} from 'lucide-react-native';
import { useSocialStore } from '@/store/social-store';

interface MenuItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress: () => void;
  badge?: number;
  color?: string;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, title, subtitle, onPress, badge, color = '#1877F2' }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
      {React.cloneElement(icon as React.ReactElement, { color, size: 24 } as any)}
    </View>
    <View style={styles.menuContent}>
      <Text style={styles.menuTitle}>{title}</Text>
      {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
    </View>
    {badge && badge > 0 && (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{badge}</Text>
      </View>
    )}
    <ChevronRight size={20} color="#65676B" />
  </TouchableOpacity>
);

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <Text style={styles.sectionHeader}>{title}</Text>
);

export default function MenuScreen() {
  const { currentUser, friendRequests } = useSocialStore();
  const pendingRequests = friendRequests.filter(r => r.status === 'pending').length;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Menu',
          headerStyle: { backgroundColor: '#1877F2' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
        }}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <TouchableOpacity style={styles.profileSection} onPress={() => router.push('/(tabs)/profile')}>
          <Image source={{ uri: currentUser.avatar }} style={styles.profileAvatar} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{currentUser.name}</Text>
            <Text style={styles.profileSubtext}>View your profile</Text>
          </View>
          <ChevronRight size={20} color="#65676B" />
        </TouchableOpacity>

        {/* Main Features */}
        <SectionHeader title="Your shortcuts" />
        <MenuItem
          icon={<Users />}
          title="Friends"
          subtitle={`${currentUser.friendsCount} friends`}
          onPress={() => router.push('/friends')}
          badge={pendingRequests}
          color="#42B883"
        />
        <MenuItem
          icon={<ShoppingBag />}
          title="Marketplace"
          subtitle="Buy and sell locally"
          onPress={() => console.log('Navigate to Marketplace')}
          color="#FF6B35"
        />
        <MenuItem
          icon={<Users />}
          title="Groups"
          subtitle="Connect with communities"
          onPress={() => console.log('Navigate to Groups')}
          color="#1877F2"
        />
        <MenuItem
          icon={<Calendar />}
          title="Events"
          subtitle="Discover local events"
          onPress={() => console.log('Navigate to Events')}
          color="#E74C3C"
        />
        <MenuItem
          icon={<FileText />}
          title="Pages"
          subtitle="Follow your favorite brands"
          onPress={() => console.log('Navigate to Pages')}
          color="#9B59B6"
        />
        <MenuItem
          icon={<Play />}
          title="Watch"
          subtitle="Videos and live streams"
          onPress={() => console.log('Navigate to Watch')}
          color="#E91E63"
        />
        <MenuItem
          icon={<MessageCircle />}
          title="Messenger"
          subtitle="Chat with friends"
          onPress={() => console.log('Navigate to Messenger')}
          color="#00BCD4"
        />
        <MenuItem
          icon={<Bookmark />}
          title="Saved"
          subtitle="Items you've saved"
          onPress={() => console.log('Navigate to Saved')}
          color="#9C27B0"
        />

        {/* Entertainment */}
        <SectionHeader title="Entertainment" />
        <MenuItem
          icon={<Gamepad2 />}
          title="Gaming"
          subtitle="Play games with friends"
          onPress={() => {}}
          color="#FF5722"
        />
        <MenuItem
          icon={<Music />}
          title="Music"
          subtitle="Listen and share music"
          onPress={() => {}}
          color="#4CAF50"
        />
        <MenuItem
          icon={<Camera />}
          title="Stories"
          subtitle="Share moments"
          onPress={() => {}}
          color="#FF9800"
        />

        {/* Business */}
        <SectionHeader title="Business & Professional" />
        <MenuItem
          icon={<TrendingUp />}
          title="Creator Studio"
          subtitle="Manage your content"
          onPress={() => {}}
          color="#607D8B"
        />
        <MenuItem
          icon={<Briefcase />}
          title="Jobs"
          subtitle="Find career opportunities"
          onPress={() => {}}
          color="#795548"
        />
        <MenuItem
          icon={<GraduationCap />}
          title="Learning"
          subtitle="Courses and tutorials"
          onPress={() => {}}
          color="#3F51B5"
        />

        {/* Utilities */}
        <SectionHeader title="Utilities" />
        <MenuItem
          icon={<MapPin />}
          title="Nearby"
          subtitle="Discover local places"
          onPress={() => {}}
          color="#009688"
        />
        <MenuItem
          icon={<Clock />}
          title="Memories"
          subtitle="Look back on this day"
          onPress={() => {}}
          color="#FFC107"
        />
        <MenuItem
          icon={<Star />}
          title="Favorites"
          subtitle="Quick access to favorites"
          onPress={() => {}}
          color="#FFEB3B"
        />
        <MenuItem
          icon={<Globe />}
          title="Crisis Response"
          subtitle="Find and give help"
          onPress={() => {}}
          color="#F44336"
        />
        <MenuItem
          icon={<Heart />}
          title="Fundraisers"
          subtitle="Support causes you care about"
          onPress={() => {}}
          color="#E91E63"
        />
        <MenuItem
          icon={<Gift />}
          title="Birthdays"
          subtitle="See upcoming birthdays"
          onPress={() => {}}
          color="#FF5722"
        />

        {/* Settings & Support */}
        <SectionHeader title="Settings & Support" />
        <MenuItem
          icon={<Settings />}
          title="Settings & Privacy"
          subtitle="Manage your account"
          onPress={() => router.push('/settings')}
          color="#607D8B"
        />
        <MenuItem
          icon={<HelpCircle />}
          title="Help & Support"
          subtitle="Get help or report issues"
          onPress={() => {}}
          color="#9E9E9E"
        />
        <MenuItem
          icon={<Shield />}
          title="Privacy Checkup"
          subtitle="Review your privacy settings"
          onPress={() => {}}
          color="#4CAF50"
        />
        <MenuItem
          icon={<Zap />}
          title="Activity Log"
          subtitle="Review your activity"
          onPress={() => {}}
          color="#FF9800"
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Facebook • Version 2024.1.0</Text>
          <Text style={styles.footerSubtext}>Meta © 2024</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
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
  profileSection: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 8,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C1E21',
    marginBottom: 2,
  },
  profileSubtext: {
    fontSize: 14,
    color: '#65676B',
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#65676B',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F0F2F5',
  },
  menuItem: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1E21',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 13,
    color: '#65676B',
  },
  badge: {
    backgroundColor: '#E4405F',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 8,
    minWidth: 20,
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 14,
    color: '#65676B',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#8A8D91',
  },
});