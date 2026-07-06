import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    await AsyncStorage.setItem('user_logged_in', 'true');
    await AsyncStorage.setItem('user_name', name.trim());
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' }}
    >
      <Text style={{ fontSize: 32, fontWeight: '800', color: '#111827', marginBottom: 8 }}>
        Create Account
      </Text>
      <Text style={{ color: '#6B7280', marginBottom: 32, fontSize: 15 }}>
        Start mastering the real estate exam
      </Text>

      <TextInput
        style={{
          backgroundColor: '#F9FAFB',
          padding: 16,
          borderRadius: 12,
          fontSize: 15,
          marginBottom: 12,
          borderWidth: 1,
          borderColor: '#E5E7EB',
        }}
        placeholder="Full Name"
        placeholderTextColor="#9CA3AF"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={{
          backgroundColor: '#F9FAFB',
          padding: 16,
          borderRadius: 12,
          fontSize: 15,
          marginBottom: 12,
          borderWidth: 1,
          borderColor: '#E5E7EB',
        }}
        placeholder="Email"
        placeholderTextColor="#9CA3AF"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={{
          backgroundColor: '#F9FAFB',
          padding: 16,
          borderRadius: 12,
          fontSize: 15,
          marginBottom: 24,
          borderWidth: 1,
          borderColor: '#E5E7EB',
        }}
        placeholder="Password (min 6 chars)"
        placeholderTextColor="#9CA3AF"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        onPress={handleSignup}
        style={{
          backgroundColor: '#2563EB',
          paddingVertical: 16,
          borderRadius: 12,
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
          Create Account
        </Text>
      </TouchableOpacity>

      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 24 }}>
        <Text style={{ color: '#6B7280' }}>Already have an account? </Text>
        <Link href="/(auth)/login">
          <Text style={{ color: '#2563EB', fontWeight: '600' }}>Sign In</Text>
        </Link>
      </View>
    </KeyboardAvoidingView>
  );
}
