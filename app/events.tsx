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
  Calendar,
  Plus,
  MapPin,
  Clock,
  Users,
  Star,
  Filter,
  Search,
} from 'lucide-react-native';
import { Event, User } from '@/types';

const mockOrganizers: User[] = [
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

const mockEvents: Event[] = [
  {
    id: '1',
    organizer: mockOrganizers[0],
    title: 'Photography Workshop: Street Photography',
    description: 'Join us for an intensive street photography workshop in downtown. Learn composition, lighting, and storytelling techniques from professional photographers.',
    coverPhoto: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=200&fit=crop',
    startDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000), // 4 hours later
    location: 'Downtown Arts District',
    address: '123 Main St, San Francisco, CA',
    category: 'Arts & Photography',
    privacy: 'public',
    attendees: mockOrganizers,
    interested: [],
    going: [mockOrganizers[1]],
    ticketPrice: 45,
    isAttending: 'interested',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: '2',
    organizer: mockOrganizers[1],
    title: 'Food Truck Festival',
    description: 'The biggest food truck festival of the year! Over 50 food trucks, live music, and family-friendly activities.',
    coverPhoto: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=200&fit=crop',
    startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000), // 8 hours later
    location: 'Central Park',
    address: 'Central Park, Los Angeles, CA',
    category: 'Food & Dining',
    privacy: 'public',
    attendees: mockOrganizers,
    interested: [mockOrganizers[0]],
    going: [mockOrganizers[2]],
    maxAttendees: 5000,
    isAttending: 'going',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
  },
  {
    id: '3',
    organizer: mockOrganizers[2],
    title: 'Tech Startup Networking Night',
    description: 'Connect with fellow entrepreneurs, investors, and tech enthusiasts. Pitch your ideas and find potential co-founders.',
    coverPhoto: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=200&fit=crop',
    startDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000), // 3 hours later
    location: 'Innovation Hub',
    address: '456 Tech Blvd, Austin, TX',
    category: 'Business & Technology',
    privacy: 'public',
    attendees: mockOrganizers,
    interested: [mockOrganizers[1]],
    going: [],
    ticketPrice: 25,
    isAttending: null,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: '4',
    organizer: mockOrganizers[0],
    title: 'Morning Yoga in the Park',
    description: 'Start your weekend with a peaceful yoga session in the beautiful botanical gardens. All levels welcome!',
    coverPhoto: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop',
    startDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 90 * 60 * 1000), // 1.5 hours later
    location: 'Botanical Gardens',
    address: '789 Garden Way, Miami, FL',
    category: 'Health & Fitness',
    privacy: 'public',
    attendees: mockOrganizers,
    interested: [mockOrganizers[2]],
    going: [mockOrganizers[0], mockOrganizers[1]],
    isAttending: 'going',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

const categories = [
  { id: 'all', name: 'All Events', icon: '📅' },
  { id: 'going', name: 'Going', icon: '✅' },
  { id: 'interested', name: 'Interested', icon: '⭐' },
  { id: 'nearby', name: 'Nearby', icon: '📍' },
  { id: 'this_week', name: 'This Week', icon: '📆' },
];

interface EventCardProps {
  event: Event;
  onPress: () => void;
  onAttendanceChange: (status: 'going' | 'interested' | 'not_going') => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onPress, onAttendanceChange }) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getAttendanceButtonStyle = (status: string) => {
    if (event.isAttending === status) {
      switch (status) {
        case 'going':
          return [styles.attendanceButton, styles.goingButton];
        case 'interested':
          return [styles.attendanceButton, styles.interestedButton];
        default:
          return styles.attendanceButton;
      }
    }
    return styles.attendanceButton;
  };

  const getAttendanceButtonText = (status: string) => {
    if (event.isAttending === status) {
      switch (status) {
        case 'going':
          return 'Going';
        case 'interested':
          return 'Interested';
        default:
          return status;
      }
    }
    return status === 'going' ? 'Go' : 'Interested';
  };

  return (
    <TouchableOpacity style={styles.eventCard} onPress={onPress}>
      <Image source={{ uri: event.coverPhoto }} style={styles.eventCover} />
      
      <View style={styles.eventContent}>
        <View style={styles.eventHeader}>
          <View style={styles.dateContainer}>
            <Text style={styles.dateText}>{formatDate(event.startDate)}</Text>
            <Text style={styles.timeText}>{formatTime(event.startDate)}</Text>
          </View>
          {event.ticketPrice && (
            <View style={styles.priceContainer}>
              <Text style={styles.priceText}>${event.ticketPrice}</Text>
            </View>
          )}
        </View>
        
        <Text style={styles.eventTitle} numberOfLines={2}>{event.title}</Text>
        
        <View style={styles.locationContainer}>
          <MapPin size={14} color="#65676B" />
          <Text style={styles.locationText} numberOfLines={1}>{event.location}</Text>
        </View>
        
        <View style={styles.organizerContainer}>
          <Image source={{ uri: event.organizer.avatar }} style={styles.organizerAvatar} />
          <Text style={styles.organizerText}>by {event.organizer.name}</Text>
        </View>
        
        <View style={styles.attendanceContainer}>
          <View style={styles.attendanceStats}>
            <Users size={14} color="#65676B" />
            <Text style={styles.attendanceText}>
              {event.going.length} going • {event.interested.length} interested
            </Text>
          </View>
        </View>
        
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={getAttendanceButtonStyle('interested')}
            onPress={() => onAttendanceChange('interested')}
          >
            <Star size={16} color={event.isAttending === 'interested' ? '#FFFFFF' : '#1877F2'} />
            <Text style={[
              styles.attendanceButtonText,
              event.isAttending === 'interested' && styles.selectedButtonText,
            ]}>
              {getAttendanceButtonText('interested')}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={getAttendanceButtonStyle('going')}
            onPress={() => onAttendanceChange('going')}
          >
            <Calendar size={16} color={event.isAttending === 'going' ? '#FFFFFF' : '#1877F2'} />
            <Text style={[
              styles.attendanceButtonText,
              event.isAttending === 'going' && styles.selectedButtonText,
            ]}>
              {getAttendanceButtonText('going')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function EventsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [events, setEvents] = useState<Event[]>(mockEvents);

  const handleAttendanceChange = (eventId: string, status: 'going' | 'interested' | 'not_going') => {
    setEvents(prevEvents =>
      prevEvents.map(event => {
        if (event.id === eventId) {
          return { ...event, isAttending: event.isAttending === status ? null : status };
        }
        return event;
      })
    );
  };

  const filteredEvents = events.filter(event => {
    switch (selectedCategory) {
      case 'going':
        return event.isAttending === 'going';
      case 'interested':
        return event.isAttending === 'interested';
      case 'nearby':
        return true; // In a real app, this would filter by location
      case 'this_week':
        const oneWeekFromNow = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        return event.startDate <= oneWeekFromNow;
      default:
        return true;
    }
  });

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Events',
          headerStyle: { backgroundColor: '#1877F2' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
          headerRight: () => (
            <View style={styles.headerButtons}>
              <TouchableOpacity style={styles.headerButton}>
                <Search size={20} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerButton}>
                <Plus size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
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
            <Text style={styles.categoryEmoji}>{category.icon}</Text>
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

      {/* Events List */}
      <FlatList
        data={filteredEvents}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onPress={() => console.log('View event:', item.title)}
            onAttendanceChange={(status) => handleAttendanceChange(item.id, status)}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.eventsContainer}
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
  headerButtons: {
    flexDirection: 'row',
    marginRight: 16,
  },
  headerButton: {
    marginLeft: 16,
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
  categoryEmoji: {
    fontSize: 16,
    marginBottom: 4,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#65676B',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  eventsContainer: {
    padding: 16,
  },
  eventCard: {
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
  eventCover: {
    width: '100%',
    height: 150,
    backgroundColor: '#F0F2F5',
  },
  eventContent: {
    padding: 16,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  dateContainer: {
    alignItems: 'flex-start',
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1877F2',
  },
  timeText: {
    fontSize: 12,
    color: '#65676B',
    marginTop: 2,
  },
  priceContainer: {
    backgroundColor: '#E7F3FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priceText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1877F2',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1E21',
    marginBottom: 8,
    lineHeight: 22,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    fontSize: 14,
    color: '#65676B',
    marginLeft: 6,
    flex: 1,
  },
  organizerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  organizerAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
  },
  organizerText: {
    fontSize: 12,
    color: '#65676B',
  },
  attendanceContainer: {
    marginBottom: 12,
  },
  attendanceStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendanceText: {
    fontSize: 12,
    color: '#65676B',
    marginLeft: 6,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  attendanceButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#1877F2',
    marginHorizontal: 4,
  },
  goingButton: {
    backgroundColor: '#1877F2',
  },
  interestedButton: {
    backgroundColor: '#42B883',
    borderColor: '#42B883',
  },
  attendanceButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1877F2',
    marginLeft: 4,
  },
  selectedButtonText: {
    color: '#FFFFFF',
  },
});