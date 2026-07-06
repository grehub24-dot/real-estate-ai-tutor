import { View, Text } from 'react-native';
import { Config } from '@/constants/Config';

interface MessageCounterProps {
  count: number;
  isPro: boolean;
}

export default function MessageCounter({ count, isPro }: MessageCounterProps) {
  if (isPro) {
    return (
      <View
        style={{
          alignSelf: 'center',
          backgroundColor: '#DCFCE7',
          paddingHorizontal: 12,
          paddingVertical: 4,
          borderRadius: 12,
          marginBottom: 8,
        }}
      >
        <Text style={{ color: '#166534', fontSize: 12, fontWeight: '600' }}>
          PRO Unlimited
        </Text>
      </View>
    );
  }

  const remaining = Config.freeMessages - count;
  if (remaining <= 0) return null;

  return (
    <View
      style={{
        alignSelf: 'center',
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        marginBottom: 8,
      }}
    >
      <Text style={{ color: '#92400E', fontSize: 12, fontWeight: '600' }}>
        {remaining} / {Config.freeMessages} free messages remaining
      </Text>
    </View>
  );
}
