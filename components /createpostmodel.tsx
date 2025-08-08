import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { X, Image as ImageIcon, Smile, Video, MapPin } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { useSocialStore } from '@/store/social-store';

interface CreatePostModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function CreatePostModal({ visible, onClose }: CreatePostModalProps) {
  const { currentUser, addPost } = useSocialStore();
  const [postText, setPostText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [location, setLocation] = useState<string>('');

  const handlePost = () => {
    if (!postText.trim() && !selectedImage && !selectedVideo) {
      Alert.alert('Error', 'Please add some content to your post');
      return;
    }

    addPost(postText.trim(), selectedImage || undefined, selectedVideo || undefined);
    setPostText('');
    setSelectedImage(null);
    setSelectedVideo(null);
    setLocation('');
    onClose();
  };

  const pickImage = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Info', 'Image picker is not available on web');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setSelectedVideo(null); // Clear video if image is selected
    }
  };

  const pickVideo = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Info', 'Video picker is not available on web');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedVideo(result.assets[0].uri);
      setSelectedImage(null); // Clear image if video is selected
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
  };

  const removeVideo = () => {
    setSelectedVideo(null);
  };

  const addLocation = () => {
    Alert.prompt(
      'Add Location',
      'Where are you?',
      (text) => {
        if (text) {
          setLocation(text);
        }
      },
      'plain-text',
      location
    );
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X size={24} color="#050505" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Post</Text>
          <TouchableOpacity
            onPress={handlePost}
            style={[
              styles.postButton,
              (!postText.trim() && !selectedImage && !selectedVideo) && styles.postButtonDisabled,
            ]}
            disabled={!postText.trim() && !selectedImage && !selectedVideo}
          >
            <Text style={[
              styles.postButtonText,
              (!postText.trim() && !selectedImage && !selectedVideo) && styles.postButtonTextDisabled,
            ]}>
              Post
            </Text>
          </TouchableOpacity>
        </View>

        {/* User Info */}
        <View style={styles.userInfo}>
          <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
          <Text style={styles.userName}>{currentUser.name}</Text>
        </View>

        {/* Text Input */}
        <TextInput
          style={styles.textInput}
          placeholder="What's on your mind?"
          placeholderTextColor="#65676B"
          multiline
          value={postText}
          onChangeText={setPostText}
          autoFocus
        />

        {/* Selected Media */}
        {selectedImage && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
            <TouchableOpacity onPress={removeImage} style={styles.removeImageButton}>
              <X size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}
        
        {selectedVideo && (
          <View style={styles.imageContainer}>
            <View style={styles.videoPlaceholder}>
              <Video size={48} color="#FFFFFF" />
              <Text style={styles.videoText}>Video Selected</Text>
            </View>
            <TouchableOpacity onPress={removeVideo} style={styles.removeImageButton}>
              <X size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}
        
        {/* Location */}
        {location && (
          <View style={styles.locationContainer}>
            <MapPin size={16} color="#65676B" />
            <Text style={styles.locationText}>{location}</Text>
            <TouchableOpacity onPress={() => setLocation('')} style={styles.removeLocationButton}>
              <X size={16} color="#65676B" />
            </TouchableOpacity>
          </View>
        )}

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity onPress={pickImage} style={styles.actionButton}>
            <ImageIcon size={24} color="#45BD62" />
            <Text style={styles.actionText}>Photo</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={pickVideo} style={styles.actionButton}>
            <Video size={24} color="#E4405F" />
            <Text style={styles.actionText}>Video</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={addLocation} style={styles.actionButton}>
            <MapPin size={24} color="#1877F2" />
            <Text style={styles.actionText}>Location</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Smile size={24} color="#F7B928" />
            <Text style={styles.actionText}>Feeling</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EA',
  },
  closeButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#050505',
  },
  postButton: {
    backgroundColor: '#1877F2',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  postButtonDisabled: {
    backgroundColor: '#E4E6EA',
  },
  postButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  postButtonTextDisabled: {
    color: '#BCC0C4',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#050505',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#050505',
    paddingHorizontal: 16,
    textAlignVertical: 'top',
    lineHeight: 22,
  },
  imageContainer: {
    margin: 16,
    position: 'relative',
  },
  selectedImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E4E6EA',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 16,
    backgroundColor: '#F0F2F5',
    borderRadius: 8,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#050505',
    marginLeft: 8,
  },
  videoPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#000000',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: '#F0F2F5',
    borderRadius: 8,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    color: '#050505',
    marginLeft: 8,
  },
  removeLocationButton: {
    padding: 4,
  },
});