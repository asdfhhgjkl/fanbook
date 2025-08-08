import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
} from 'react-native';
import { Stack, router } from 'expo-router';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Moon, 
  Globe, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  User,
  Users
} from 'lucide-react-native';
import { useSocialStore } from '@/store/social-store';

export default function SettingsScreen() {
  const { settings, updateSettings, toggleTheme } = useSocialStore();

  const handleNotificationToggle = (type: keyof typeof settings.notifications) => {
    updateSettings({
      notifications: {
        ...settings.notifications,
        [type]: !settings.notifications[type],
      },
    });
  };

  const handlePrivacyChange = (type: keyof typeof settings.privacy, value: string) => {
    updateSettings({
      privacy: {
        ...settings.privacy,
        [type]: value as any,
      },
    });
  };

  const showPrivacyOptions = (type: keyof typeof settings.privacy) => {
    const options = ['public', 'friends', 'private'];
    const currentValue = settings.privacy[type];
    
    Alert.alert(
      'Privacy Setting',
      `Choose who can see your ${type.replace('Visibility', '')}`,
      options.map(option => ({
        text: option.charAt(0).toUpperCase() + option.slice(1),
        onPress: () => handlePrivacyChange(type, option),
        style: option === currentValue ? 'default' : 'cancel',
      }))
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            // Handle logout logic here
            Alert.alert('Logged out', 'You have been logged out successfully');
          }
        },
      ]
    );
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    rightElement 
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightElement?: React.ReactNode;
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingIcon}>{icon}</View>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {rightElement || <ChevronRight size={20} color="#BCC0C4" />}
    </TouchableOpacity>
  );

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Settings',
          headerStyle: { backgroundColor: '#1877F2' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <SettingItem
            icon={<User size={20} color="#1877F2" />}
            title="Edit Profile"
            subtitle="Update your profile information"
            onPress={() => router.push('/profile')}
          />
          
          <SettingItem
            icon={<Users size={20} color="#1877F2" />}
            title="Friends"
            subtitle="Manage your friends list"
            onPress={() => router.push('/friends')}
          />
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          
          <SettingItem
            icon={<Bell size={20} color="#42B883" />}
            title="Likes"
            subtitle="Get notified when someone likes your posts"
            rightElement={
              <Switch
                value={settings.notifications.likes}
                onValueChange={() => handleNotificationToggle('likes')}
                trackColor={{ false: '#E4E6EA', true: '#1877F2' }}
                thumbColor="#FFFFFF"
              />
            }
          />
          
          <SettingItem
            icon={<Bell size={20} color="#42B883" />}
            title="Comments"
            subtitle="Get notified when someone comments on your posts"
            rightElement={
              <Switch
                value={settings.notifications.comments}
                onValueChange={() => handleNotificationToggle('comments')}
                trackColor={{ false: '#E4E6EA', true: '#1877F2' }}
                thumbColor="#FFFFFF"
              />
            }
          />
          
          <SettingItem
            icon={<Bell size={20} color="#42B883" />}
            title="Friend Requests"
            subtitle="Get notified about new friend requests"
            rightElement={
              <Switch
                value={settings.notifications.friendRequests}
                onValueChange={() => handleNotificationToggle('friendRequests')}
                trackColor={{ false: '#E4E6EA', true: '#1877F2' }}
                thumbColor="#FFFFFF"
              />
            }
          />
          
          <SettingItem
            icon={<Bell size={20} color="#42B883" />}
            title="Mentions"
            subtitle="Get notified when someone mentions you"
            rightElement={
              <Switch
                value={settings.notifications.mentions}
                onValueChange={() => handleNotificationToggle('mentions')}
                trackColor={{ false: '#E4E6EA', true: '#1877F2' }}
                thumbColor="#FFFFFF"
              />
            }
          />
          
          <SettingItem
            icon={<Bell size={20} color="#42B883" />}
            title="Stories"
            subtitle="Get notified about story updates"
            rightElement={
              <Switch
                value={settings.notifications.stories}
                onValueChange={() => handleNotificationToggle('stories')}
                trackColor={{ false: '#E4E6EA', true: '#1877F2' }}
                thumbColor="#FFFFFF"
              />
            }
          />
        </View>

        {/* Privacy Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy</Text>
          
          <SettingItem
            icon={<Shield size={20} color="#E4405F" />}
            title="Profile Visibility"
            subtitle={`Currently: ${settings.privacy.profileVisibility}`}
            onPress={() => showPrivacyOptions('profileVisibility')}
          />
          
          <SettingItem
            icon={<Shield size={20} color="#E4405F" />}
            title="Post Visibility"
            subtitle={`Currently: ${settings.privacy.postVisibility}`}
            onPress={() => showPrivacyOptions('postVisibility')}
          />
          
          <SettingItem
            icon={<Shield size={20} color="#E4405F" />}
            title="Story Visibility"
            subtitle={`Currently: ${settings.privacy.storyVisibility}`}
            onPress={() => showPrivacyOptions('storyVisibility')}
          />
        </View>

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <SettingItem
            icon={<Moon size={20} color="#9C27B0" />}
            title="Dark Mode"
            subtitle={`Currently: ${settings.theme === 'dark' ? 'On' : 'Off'}`}
            rightElement={
              <Switch
                value={settings.theme === 'dark'}
                onValueChange={toggleTheme}
                trackColor={{ false: '#E4E6EA', true: '#1877F2' }}
                thumbColor="#FFFFFF"
              />
            }
          />
          
          <SettingItem
            icon={<Globe size={20} color="#FF9800" />}
            title="Language"
            subtitle="English"
            onPress={() => Alert.alert('Language', 'Language settings coming soon!')}
          />
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <SettingItem
            icon={<HelpCircle size={20} color="#2196F3" />}
            title="Help Center"
            subtitle="Get help and support"
            onPress={() => Alert.alert('Help', 'Help center coming soon!')}
          />
          
          <SettingItem
            icon={<SettingsIcon size={20} color="#607D8B" />}
            title="About"
            subtitle="App version and information"
            onPress={() => Alert.alert('About', 'Facebook Clone v1.0.0\nBuilt with React Native & Expo')}
          />
        </View>

        {/* Logout Section */}
        <View style={styles.section}>
          <SettingItem
            icon={<LogOut size={20} color="#F44336" />}
            title="Logout"
            subtitle="Sign out of your account"
            onPress={handleLogout}
          />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#65676B',
    paddingHorizontal: 16,
    paddingVertical: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F5',
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F2F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#050505',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#65676B',
    lineHeight: 18,
  },
});