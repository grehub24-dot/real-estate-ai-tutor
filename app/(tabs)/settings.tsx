import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Config } from '@/constants/Config';

export default function Settings() {
  const router = useRouter();

  const handleResetFreeMessages = async () => {
    await AsyncStorage.setItem('free_message_count', '0');
    Alert.alert('Reset', 'Free message count reset to 0.');
  };

  const handleClearAllData = async () => {
    Alert.alert(
      'Clear All Data',
      'This will reset all your progress and settings. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.multiRemove([
              'user_is_pro',
              'free_message_count',
              'user_name',
              'user_logged_in',
            ]);
            Alert.alert('Done', 'All data cleared.');
          },
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        onPress: async () => {
          await AsyncStorage.setItem('user_logged_in', 'false');
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: '800', color: '#111827', marginBottom: 24 }}>
        Settings
      </Text>

      {/* Account Section */}
      <Text style={{ fontSize: 13, fontWeight: '600', color: '#6B7280', marginBottom: 8, textTransform: 'uppercase' }}>
        Account
      </Text>
      <View style={{ backgroundColor: '#fff', borderRadius: 16, marginBottom: 24, overflow: 'hidden' }}>
        <TouchableOpacity
          onPress={() => router.push('/paywall')}
          style={{
            padding: 16,
            borderBottomWidth: 1,
            borderBottomColor: '#F3F4F6',
          }}
        >
          <Text style={{ color: '#2563EB', fontWeight: '600', fontSize: 15 }}>
            Upgrade to PRO — ${Config.pricing.weekly}/week
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleLogout}
          style={{ padding: 16 }}
        >
          <Text style={{ color: '#EF4444', fontWeight: '600', fontSize: 15 }}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>

      {/* Data */}
      <Text style={{ fontSize: 13, fontWeight: '600', color: '#6B7280', marginBottom: 8, textTransform: 'uppercase' }}>
        Data
      </Text>
      <View style={{ backgroundColor: '#fff', borderRadius: 16, marginBottom: 24, overflow: 'hidden' }}>
        <TouchableOpacity
          onPress={handleResetFreeMessages}
          style={{
            padding: 16,
            borderBottomWidth: 1,
            borderBottomColor: '#F3F4F6',
          }}
        >
          <Text style={{ color: '#374151', fontSize: 15 }}>Reset Free Message Counter</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleClearAllData}
          style={{ padding: 16 }}
        >
          <Text style={{ color: '#EF4444', fontSize: 15 }}>Clear All Data</Text>
        </TouchableOpacity>
      </View>

      {/* App Info */}
      <Text style={{ fontSize: 13, fontWeight: '600', color: '#6B7280', marginBottom: 8, textTransform: 'uppercase' }}>
        About
      </Text>
      <View style={{ backgroundColor: '#fff', borderRadius: 16, padding: 16 }}>
        <Text style={{ color: '#374151', fontSize: 15 }}>{Config.appName}</Text>
        <Text style={{ color: '#9CA3AF', fontSize: 13, marginTop: 4 }}>Version 1.0.0</Text>
      </View>
    </View>
  );
}
