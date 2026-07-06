import { View, Text, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export default function Progress() {
  const [isPro, setIsPro] = useState(false);
  const [messagesUsed, setMessagesUsed] = useState(0);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const pro = await AsyncStorage.getItem('user_is_pro');
    const count = await AsyncStorage.getItem('free_message_count');
    setIsPro(pro === 'true');
    setMessagesUsed(parseInt(count || '0'));
  };

  const topics = [
    'Property Ownership',
    'Contracts & Agency',
    'Financing',
    'Valuation',
    'Fair Housing',
    'Property Management',
    'Real Estate Math',
  ];

  return (
    <ScrollView contentContainerStyle={{ padding: 20, backgroundColor: '#F9FAFB', flexGrow: 1 }}>
      <Text style={{ fontSize: 24, fontWeight: '800', color: '#111827', marginBottom: 4 }}>
        Your Progress
      </Text>
      <Text style={{ color: '#6B7280', fontSize: 14, marginBottom: 24 }}>
        Track your study activity
      </Text>

      {/* Stats card */}
      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 20,
          padding: 20,
          marginBottom: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 3,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 32, fontWeight: '800', color: '#2563EB' }}>
              {messagesUsed}
            </Text>
            <Text style={{ color: '#6B7280', fontSize: 12 }}>Questions</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 32, fontWeight: '800', color: '#059669' }}>
              {isPro ? '∞' : '3'}
            </Text>
            <Text style={{ color: '#6B7280', fontSize: 12 }}>Free Limit</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 32, fontWeight: '800', color: '#D97706' }}>
              {isPro ? 'PRO' : 'Free'}
            </Text>
            <Text style={{ color: '#6B7280', fontSize: 12 }}>Plan</Text>
          </View>
        </View>
      </View>

      {/* Topics */}
      <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 12 }}>
        Exam Topics
      </Text>

      {topics.map((topic, i) => (
        <View
          key={i}
          style={{
            backgroundColor: '#fff',
            borderRadius: 12,
            padding: 16,
            marginBottom: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#374151', fontSize: 15 }}>{topic}</Text>
          <View
            style={{
              backgroundColor: '#F3F4F6',
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#9CA3AF', fontSize: 12 }}>Not started</Text>
          </View>
        </View>
      ))}

      {!isPro && (
        <View
          style={{
            backgroundColor: '#EFF6FF',
            borderRadius: 16,
            padding: 16,
            marginTop: 16,
          }}
        >
          <Text style={{ color: '#1E40AF', fontSize: 13, textAlign: 'center' }}>
            Upgrade to PRO to track unlimited progress and unlock all features.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}
