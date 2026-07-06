import { View, Text, TouchableOpacity, Linking, ScrollView, Alert } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Config } from '@/constants/Config';

export default function Paywall() {
  const router = useRouter();

  const SELFANY_PRODUCT_URL = 'https://selfany.com/V0TOV8A0BH';

  const handleSubscribe = () => {
    Linking.openURL(SELFANY_PRODUCT_URL);
  };

  const handleRestore = () => {
    Alert.alert('Restore', 'No previous purchase found. Please tap Subscribe to start.');
  };

  const handleMaybeLater = () => {
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#1E3A5F' }}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 24,
        }}
      >
        {/* Close button */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ position: 'absolute', top: 60, right: 24, zIndex: 10 }}
        >
          <Text style={{ color: '#93C5FD', fontSize: 24 }}>✕</Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={{ alignItems: 'center', marginBottom: 32, marginTop: 80 }}>
          <Text style={{ fontSize: 48, marginBottom: 8 }}>🏠</Text>
          <Text
            style={{
              fontSize: 32,
              fontWeight: '800',
              color: '#fff',
              textAlign: 'center',
            }}
          >
            Ace Your Exam
          </Text>
          <Text
            style={{
              color: '#93C5FD',
              textAlign: 'center',
              fontSize: 15,
              lineHeight: 22,
              marginTop: 8,
              paddingHorizontal: 20,
            }}
          >
            Join 5,000+ students using AI to pass the real estate exam on the first try
          </Text>
        </View>

        {/* Features */}
        <View style={{ marginBottom: 32 }}>
          {[
            { icon: '🧠', text: 'AI tutor trained on exam content' },
            { icon: '📝', text: 'Practice questions with instant feedback' },
            { icon: '📊', text: 'Track your progress & weak areas' },
            { icon: '⚡', text: 'Unlimited questions — no caps' },
            { icon: '📱', text: 'Study anywhere, anytime' },
          ].map((feat, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 20, marginRight: 12 }}>{feat.icon}</Text>
              <Text style={{ color: '#E2E8F0', fontSize: 15 }}>{feat.text}</Text>
            </View>
          ))}
        </View>

        {/* Pricing Card */}
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 24,
            padding: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.2,
            shadowRadius: 24,
            elevation: 12,
          }}
        >
          {/* Weekly - Recommended */}
          <View
            style={{
              backgroundColor: '#FEF3C7',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
              borderWidth: 2,
              borderColor: '#F59E0B',
              position: 'relative',
            }}
          >
            <View
              style={{
                position: 'absolute',
                top: -10,
                right: 16,
                backgroundColor: '#F59E0B',
                paddingHorizontal: 12,
                paddingVertical: 2,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>
                POPULAR
              </Text>
            </View>
            <TouchableOpacity onPress={handleSubscribe}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <View>
                  <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827' }}>
                    Weekly Access
                  </Text>
                  <Text style={{ color: '#6B7280', fontSize: 13 }}>
                    Cancel anytime
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text
                    style={{
                      color: '#9CA3AF',
                      fontSize: 12,
                      textDecorationLine: 'line-through',
                    }}
                  >
                    $19.99
                  </Text>
                  <Text style={{ fontSize: 28, fontWeight: '800', color: '#111827' }}>
                    ${Config.pricing.weekly}
                  </Text>
                  <Text style={{ color: '#6B7280', fontSize: 11 }}>/week</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Monthly */}
          <TouchableOpacity
            onPress={handleSubscribe}
            style={{
              backgroundColor: '#F9FAFB',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View>
                <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827' }}>
                  Monthly Access
                </Text>
                <Text style={{ color: '#6B7280', fontSize: 13 }}>
                  Best value for serious students
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontSize: 24, fontWeight: '700', color: '#111827' }}>
                  ${Config.pricing.monthly}
                </Text>
                <Text style={{ color: '#6B7280', fontSize: 11 }}>/month</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Lifetime */}
          <TouchableOpacity
            onPress={handleSubscribe}
            style={{
              backgroundColor: '#F9FAFB',
              borderRadius: 12,
              padding: 16,
              marginBottom: 20,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View>
                <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827' }}>
                  Lifetime Access
                </Text>
                <Text style={{ color: '#6B7280', fontSize: 13 }}>
                  One-time payment, forever access
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontSize: 24, fontWeight: '700', color: '#111827' }}>
                  ${Config.pricing.lifetime}
                </Text>
                <Text style={{ color: '#6B7280', fontSize: 11 }}>one-time</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* CTA */}
          <TouchableOpacity
            onPress={handleSubscribe}
            style={{
              backgroundColor: '#2563EB',
              paddingVertical: 16,
              borderRadius: 14,
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>
              Start Learning Now
            </Text>
          </TouchableOpacity>

          {/* Restore */}
          <TouchableOpacity onPress={handleRestore} style={{ alignItems: 'center' }}>
            <Text style={{ color: '#6B7280', fontSize: 12 }}>
              Restore Purchase
            </Text>
          </TouchableOpacity>
        </View>

        {/* Maybe later */}
        <TouchableOpacity
          onPress={handleMaybeLater}
          style={{ alignItems: 'center', marginTop: 20, marginBottom: 40 }}
        >
          <Text style={{ color: '#93C5FD', fontSize: 15 }}>Maybe later</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
