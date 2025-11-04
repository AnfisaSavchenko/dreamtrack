import { Tabs } from 'expo-router';
import { colors } from '@/constants/theme';
import { Platform, Text } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.coral,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.backgroundSecondary,
          borderTopColor: colors.cardBorder,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Journal',
          tabBarIcon: ({ color, size }) => <TabBarIcon name="book" color={color} size={size} />,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: 'My Report',
          tabBarIcon: ({ color, size }) => (
            <TabBarIcon name="assessment" color={color} size={size} />
          ),
          headerShown: false,
        }}
      />
    </Tabs>
  );
}

// Simple icon component using emoji for clean look
function TabBarIcon({ name, color }: { name: string; color: string; size: number }) {
  const icons: Record<string, string> = {
    book: '📖',
    assessment: '📊',
  };

  return (
    <Text style={{ fontSize: 24, opacity: color === colors.coral ? 1 : 0.6 }}>
      {icons[name] || '•'}
    </Text>
  );
}
