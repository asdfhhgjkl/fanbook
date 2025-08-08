import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  TextInput,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { Stack } from 'expo-router';
import {
  Search,
  Filter,
  MapPin,
  Heart,
  Share,
  MessageCircle,
  Star,
  Plus,
} from 'lucide-react-native';
import { MarketplaceItem, User } from '@/types';

const mockSeller1: User = {
  id: '1',
  name: 'Sarah Johnson',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
};

const mockSeller2: User = {
  id: '2',
  name: 'Mike Chen',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
};

const mockSeller3: User = {
  id: '3',
  name: 'Emma Davis',
  avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
};

const mockMarketplaceItems: MarketplaceItem[] = [
  {
    id: '1',
    seller: mockSeller1,
    title: 'iPhone 14 Pro - Excellent Condition',
    description: 'Barely used iPhone 14 Pro in Space Black. Includes original box, charger, and screen protector already applied.',
    price: 899,
    currency: 'USD',
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop'],
    category: 'Electronics',
    condition: 'like_new',
    location: 'San Francisco, CA',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isAvailable: true,
    views: 124,
    saves: 18,
    isSaved: false,
  },
  {
    id: '2',
    seller: mockSeller2,
    title: 'Vintage Leather Sofa',
    description: 'Beautiful vintage brown leather sofa in great condition. Perfect for living room or office. Must pick up.',
    price: 450,
    currency: 'USD',
    images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'],
    category: 'Furniture',
    condition: 'good',
    location: 'Los Angeles, CA',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    isAvailable: true,
    views: 89,
    saves: 12,
    isSaved: true,
  },
  {
    id: '3',
    seller: mockSeller3,
    title: 'Mountain Bike - Trek X-Caliber',
    description: 'Trek X-Caliber 8 mountain bike, size Medium. Great for trails and city riding. Recently serviced.',
    price: 650,
    currency: 'USD',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'],
    category: 'Sports',
    condition: 'good',
    location: 'Miami, FL',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    isAvailable: true,
    views: 67,
    saves: 9,
    isSaved: false,
  },
  {
    id: '4',
    seller: mockSeller1,
    title: 'Canon EOS R5 Camera',
    description: 'Professional camera in excellent condition. Includes 24-70mm lens, extra batteries, and camera bag.',
    price: 2800,
    currency: 'USD',
    images: ['https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=300&fit=crop'],
    category: 'Electronics',
    condition: 'like_new',
    location: 'San Francisco, CA',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    isAvailable: true,
    views: 156,
    saves: 34,
    isSaved: false,
  },
];

const categories = [
  { id: 'all', name: 'All', icon: '🏪' },
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'furniture', name: 'Furniture', icon: '🛋️' },
  { id: 'clothing', name: 'Clothing', icon: '👕' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'books', name: 'Books', icon: '📚' },
  { id: 'home', name: 'Home', icon: '🏠' },
  { id: 'cars', name: 'Cars', icon: '🚗' },
];

interface MarketplaceItemCardProps {
  item: MarketplaceItem;
  onPress: () => void;
  onSave: () => void;
}

const MarketplaceItemCard: React.FC<MarketplaceItemCardProps> = ({ item, onPress, onSave }) => (
  <TouchableOpacity style={styles.itemCard} onPress={onPress}>
    <Image source={{ uri: item.images[0] }} style={styles.itemImage} />
    <TouchableOpacity style={styles.saveButton} onPress={onSave}>
      <Heart size={20} color={item.isSaved ? '#E4405F' : '#FFFFFF'} fill={item.isSaved ? '#E4405F' : 'none'} />
    </TouchableOpacity>
    
    <View style={styles.itemContent}>
      <Text style={styles.itemPrice}>${item.price.toLocaleString()}</Text>
      <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
      <View style={styles.itemLocation}>
        <MapPin size={12} color="#65676B" />
        <Text style={styles.locationText}>{item.location}</Text>
      </View>
      
      <View style={styles.sellerInfo}>
        <Image source={{ uri: item.seller.avatar }} style={styles.sellerAvatar} />
        <Text style={styles.sellerName}>{item.seller.name}</Text>
        <View style={styles.itemStats}>
          <Text style={styles.statsText}>{item.views} views</Text>
        </View>
      </View>
    </View>
  </TouchableOpacity>
);

export default function MarketplaceScreen() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [items, setItems] = useState<MarketplaceItem[]>(mockMarketplaceItems);

  const handleSaveItem = (itemId: string) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, isSaved: !item.isSaved, saves: item.isSaved ? item.saves - 1 : item.saves + 1 }
          : item
      )
    );
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           item.category.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Marketplace',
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
      
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color="#65676B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Marketplace"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#65676B"
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color="#1877F2" />
        </TouchableOpacity>
      </View>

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

      {/* Items Grid */}
      <FlatList
        data={filteredItems}
        renderItem={({ item }) => (
          <MarketplaceItemCard
            item={item}
            onPress={() => console.log('View item:', item.title)}
            onSave={() => handleSaveItem(item.id)}
          />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.itemsContainer}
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
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F2F5',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#1C1E21',
  },
  filterButton: {
    padding: 8,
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
    fontSize: 20,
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
  itemsContainer: {
    padding: 8,
  },
  itemCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    margin: 4,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  itemImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#F0F2F5',
  },
  saveButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemContent: {
    padding: 12,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1E21',
    marginBottom: 4,
  },
  itemTitle: {
    fontSize: 14,
    color: '#1C1E21',
    marginBottom: 8,
    lineHeight: 18,
  },
  itemLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    fontSize: 12,
    color: '#65676B',
    marginLeft: 4,
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sellerAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
  },
  sellerName: {
    fontSize: 12,
    color: '#65676B',
    flex: 1,
  },
  itemStats: {
    alignItems: 'flex-end',
  },
  statsText: {
    fontSize: 11,
    color: '#8A8D91',
  },
});