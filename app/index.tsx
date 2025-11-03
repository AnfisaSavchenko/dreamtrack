import { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { storageUtils } from '@/utils/storage';
import { colors } from '@/constants/theme';

export default function Index() {
  const router = useRouter();

  const checkOnboardingStatus = async () => {
    try {
      const hasCompleted = await storageUtils.hasCompletedOnboarding();

      // Small delay for smooth transition
      await new Promise(resolve => setTimeout(resolve, 300));

      if (hasCompleted) {
        router.replace('/(tabs)');
      } else {
        router.replace('/welcome');
      }
    } catch (error) {
      console.error('Error checking onboarding:', error);
      // Default to welcome screen on error
      router.replace('/welcome');
    }
  };

  useEffect(() => {
    checkOnboardingStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
