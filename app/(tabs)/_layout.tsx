import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#1E3A5F' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          borderTopColor: '#E5E7EB',
          backgroundColor: '#fff',
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          headerTitle: 'RealEstate AI Tutor',
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => {
            const { Text } = require('react-native');
            return <Text style={{ fontSize: 20, color }}>🏠</Text>;
          },
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
          headerTitle: 'My Progress',
          tabBarIcon: ({ color }) => {
            const { Text } = require('react-native');
            return <Text style={{ fontSize: 20, color }}>📊</Text>;
          },
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          headerTitle: 'Settings',
          tabBarIcon: ({ color }) => {
            const { Text } = require('react-native');
            return <Text style={{ fontSize: 20, color }}>⚙️</Text>;
          },
        }}
      />
    </Tabs>
  );
}
