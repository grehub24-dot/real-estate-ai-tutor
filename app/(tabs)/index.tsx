import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Config } from '@/constants/Config';

export default function Dashboard() {
  const router = useRouter();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('user_name').then(name => {
      if (name) setUserName(name);
    });
  }, []);

  const subjects = Object.entries(Config.subjects).map(([key, val]) => ({
    id: key,
    ...val,
  }));

  return (
    <ScrollView
      contentContainerStyle={{ padding: 20, backgroundColor: '#F9FAFB', flexGrow: 1 }}
    >
      <Text style={{ fontSize: 24, fontWeight: '800', color: '#111827', marginBottom: 4 }}>
        {userName ? `Hi, ${userName}` : 'Ready to Study?'}
      </Text>
      <Text style={{ color: '#6B7280', fontSize: 14, marginBottom: 24 }}>
        Master the real estate exam with AI tutoring
      </Text>

      {subjects.map((subject) => (
        <TouchableOpacity
          key={subject.id}
          onPress={() => router.push(`/chat/${subject.id}`)}
          style={{
            backgroundColor: '#fff',
            borderRadius: 20,
            padding: 24,
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 3,
            borderWidth: 1,
            borderColor: '#F3F4F6',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 40, marginRight: 16 }}>{subject.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>
                {subject.label}
              </Text>
              <Text style={{ color: '#6B7280', fontSize: 13, marginTop: 4 }}>
                {subject.description}
              </Text>
            </View>
            <Text style={{ color: '#9CA3AF', fontSize: 20 }}>→</Text>
          </View>
        </TouchableOpacity>
      ))}

      {/* Free trial reminder */}
      <View
        style={{
          backgroundColor: '#FEF3C7',
          borderRadius: 16,
          padding: 16,
          marginTop: 8,
        }}
      >
        <Text style={{ color: '#92400E', fontSize: 13, textAlign: 'center' }}>
          You have {Config.freeMessages} free messages. No credit card required.
        </Text>
      </View>
    </ScrollView>
  );
}
