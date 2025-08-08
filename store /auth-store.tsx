import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect } from 'react';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise < boolean > ;
  signup: (name: string, email: string, password: string) => Promise < boolean > ;
  logout: () => Promise < void > ;
}

const STORAGE_KEY = 'auth_user';

// Mock users for demo
const mockUsers = [
{
  id: 'user1',
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  bio: 'Software developer and tech enthusiast 💻',
  location: 'San Francisco, CA',
  joinDate: new Date('2020-01-15'),
  friendsCount: 234,
  postsCount: 45,
  photosCount: 123,
  isOnline: true,
},
{
  id: 'user2',
  name: 'Jane Smith',
  email: 'jane@example.com',
  password: 'password123',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  bio: 'Travel blogger and photographer 📸 ✈️',
  location: 'New York, NY',
  joinDate: new Date('2019-08-20'),
  friendsCount: 567,
  postsCount: 89,
  photosCount: 234,
  isOnline: true,
}, ];

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [user, setUser] = useState < User | null > (null);
  const [isLoading, setIsLoading] = useState < boolean > (true);
  
  useEffect(() => {
    loadStoredUser();
  }, []);
  
  const loadStoredUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.log('Error loading stored user:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const login = async (email: string, password: string): Promise < boolean > => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = mockUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      const userData = userWithoutPassword as User;
      
      setUser(userData);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };
  
  const signup = async (name: string, email: string, password: string): Promise < boolean > => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase()
    );
    
    if (existingUser) {
      setIsLoading(false);
      return false;
    }
    
    // Create new user
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face`,
      bio: 'New to the community! 👋',
      location: 'Unknown',
      joinDate: new Date(),
      friendsCount: 0,
      postsCount: 0,
      photosCount: 0,
      isOnline: true,
    };
    
    setUser(newUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setIsLoading(false);
    return true;
  };
  
  const logout = async (): Promise < void > => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };
  
  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  }
  as AuthState;
});