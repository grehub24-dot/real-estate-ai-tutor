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

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    // For 48h MVP: skip real auth — just store a flag
    await AsyncStorage.setItem('user_logged_in', 'true');
    router.replace('/(tabs)');
  };

  const handleSkip = async () => {
    await AsyncStorage.setItem('user_logged_in', 'true');
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' }}
    >
      <Text style={{ fontSize: 32, fontWeight: '800', color: '#111827', marginBottom: 8 }}>
        Welcome Back
      </Text>
      <Text style={{ color: '#6B7280', marginBottom: 32, fontSize: 15 }}>
        Sign in to continue your studies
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
        placeholder="Password"
        placeholderTextColor="#9CA3AF"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={{
          backgroundColor: '#2563EB',
          paddingVertical: 16,
          borderRadius: 12,
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
          Sign In
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleSkip}
        style={{
          paddingVertical: 12,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#6B7280', fontSize: 14 }}>
          Continue as Guest
        </Text>
      </TouchableOpacity>

      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 24 }}>
        <Text style={{ color: '#6B7280' }}>Don't have an account? </Text>
        <Link href="/(auth)/signup">
          <Text style={{ color: '#2563EB', fontWeight: '600' }}>Sign Up</Text>
        </Link>
      </View>
    </KeyboardAvoidingView>
  );
}
