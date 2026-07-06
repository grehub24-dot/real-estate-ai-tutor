import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MessageBubble from '@/components/chat/MessageBubble';
import MessageCounter from '@/components/chat/MessageCounter';
import { sendMessageToAI } from '@/lib/ai';
import { Config } from '@/constants/Config';

const STORAGE_KEYS = {
  isPro: 'user_is_pro',
  messageCount: 'free_message_count',
};

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [freeCount, setFreeCount] = useState(0);
  const [initialized, setInitialized] = useState(false);
  const [showPaywallCard, setShowPaywallCard] = useState(false);

  const subject = id || 'Real-Estate';
  const subjectConfig = Config.subjects[subject as keyof typeof Config.subjects] || Config.subjects['Real-Estate'];

  useEffect(() => {
    checkUserStatus();
  }, []);

  useEffect(() => {
    const params = Object.fromEntries(
      new URLSearchParams(window.location.search).entries()
    );
    if (params[Config.payment.successParam] === Config.payment.successValue) {
      unlockProMode();
    }
  }, []);

  const checkUserStatus = async () => {
    try {
      const pro = await AsyncStorage.getItem(STORAGE_KEYS.isPro);
      if (pro === 'true') {
        setIsPro(true);
      }
      const countStr = await AsyncStorage.getItem(STORAGE_KEYS.messageCount) || '0';
      setFreeCount(parseInt(countStr));
      setInitialized(true);
    } catch {
      setInitialized(true);
    }
  };

  const unlockProMode = async () => {
    await AsyncStorage.setItem(STORAGE_KEYS.isPro, 'true');
    setIsPro(true);
    setShowPaywallCard(false);
    Alert.alert('Welcome to PRO!', 'You now have unlimited access to the AI Tutor.');
  };

  const incrementFreeCount = async () => {
    const newCount = freeCount + 1;
    setFreeCount(newCount);
    await AsyncStorage.setItem(STORAGE_KEYS.messageCount, newCount.toString());
    return newCount;
  };

  const handleSend = useCallback(async () => {
    if (!input.trim() || loading) return;

    if (!isPro) {
      if (freeCount >= Config.freeMessages) {
        setShowPaywallCard(true);
        return;
      }
      await incrementFreeCount();
    }

    const userMsg: Message = { role: 'user', content: input.trim() };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await sendMessageToAI(
        updatedMessages.map(m => ({ role: m.role, content: m.content })),
        subject
      );
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  }, [input, loading, isPro, freeCount, messages, subject]);

  const handleSendOnPaywall = () => {
    setShowPaywallCard(true);
  };

  if (!initialized) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#FFFFFF' }}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <Stack.Screen
        options={{
          title: subjectConfig.label,
          headerStyle: { backgroundColor: '#1E3A5F' },
          headerTintColor: '#fff',
        }}
      />

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: true })
        }
        ListHeaderComponent={
          <MessageCounter count={freeCount} isPro={isPro} />
        }
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingTop: 40 }}>
            <Text style={{ fontSize: 48, marginBottom: 16 }}>
              {subjectConfig.icon}
            </Text>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                color: '#111827',
                textAlign: 'center',
                marginBottom: 8,
              }}
            >
              {subjectConfig.label}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: '#6B7280',
                textAlign: 'center',
                lineHeight: 20,
                paddingHorizontal: 20,
              }}
            >
              {subjectConfig.description}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: '#9CA3AF',
                textAlign: 'center',
                marginTop: 20,
                paddingHorizontal: 40,
              }}
            >
              Ask any question to get started. Example: "Explain the difference between a fixed-rate and adjustable-rate mortgage."
            </Text>
          </View>
        }
        renderItem={({ item }) => <MessageBubble role={item.role} content={item.content} />}
      />

      {showPaywallCard && (
        <View
          style={{
            padding: 16,
            backgroundColor: '#1E3A5F',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.15,
            shadowRadius: 12,
            elevation: 10,
          }}
        >
          <Text
            style={{
              color: '#fff',
              fontWeight: '700',
              fontSize: 16,
              textAlign: 'center',
              marginBottom: 4,
            }}
          >
            Free messages used up!
          </Text>
          <Text
            style={{
              color: '#93C5FD',
              fontSize: 13,
              textAlign: 'center',
              marginBottom: 12,
            }}
          >
            Unlock unlimited tutoring for ${Config.pricing.weekly}/week
          </Text>
          <TouchableOpacity
            onPress={() => router.push('/paywall')}
            style={{
              backgroundColor: '#F59E0B',
              paddingVertical: 14,
              borderRadius: 12,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>
              Unlock AI Tutor — ${Config.pricing.weekly}/week
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {!showPaywallCard && (
        <View
          style={{
            padding: 16,
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#fff',
          }}
        >
          <TextInput
            style={{
              flex: 1,
              backgroundColor: '#F9FAFB',
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderRadius: 24,
              fontSize: 15,
              marginRight: 8,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}
            placeholder="Ask a real estate question..."
            placeholderTextColor="#9CA3AF"
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={2000}
          />
          <TouchableOpacity
            onPress={handleSend}
            disabled={loading || !input.trim()}
            style={{
              backgroundColor: loading || !input.trim() ? '#93C5FD' : '#2563EB',
              width: 48,
              height: 48,
              borderRadius: 24,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={{ color: '#fff', fontSize: 18 }}>→</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}
