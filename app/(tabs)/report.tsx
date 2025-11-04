import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Animated,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/theme';
import { storageUtils } from '@/utils/storage';
import { generateSleepReport } from '@/services/ai';
import { JournalEntry, SleepReport } from '@/types/journal';

export default function ReportScreen() {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<SleepReport | null>(null);
  const [latestEntry, setLatestEntry] = useState<JournalEntry | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (loading) {
      // Pulsing orb animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
      // Fade in report
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
    }
  }, [loading, pulseAnim, fadeAnim]);

  const loadReport = async () => {
    try {
      setLoading(true);
      setError(null);
      fadeAnim.setValue(0);

      const entry = await storageUtils.getLatestEntry();
      setLatestEntry(entry);

      if (!entry) {
        setLoading(false);
        return;
      }

      // Check if we already have a report for this entry
      const existingReports = await storageUtils.getReports();
      const existingReport = existingReports.find((r) => r.entryId === entry.id);

      if (existingReport) {
        setReport(existingReport);
        setLoading(false);
        return;
      }

      // Generate new report
      const newReport = await generateSleepReport(entry);
      await storageUtils.saveReport(newReport);
      setReport(newReport);
    } catch (err) {
      setError('Failed to generate report. Pull to refresh to try again.');
      console.error('Error loading report:', err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadReport();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadReport();
    setRefreshing(false);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Text key={i} style={styles.star}>
        {i < rating ? '⭐' : '☆'}
      </Text>
    ));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Report</Text>
        <Text style={styles.headerSubtitle}>AI Sleep Analysis</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accent} />
        }
      >
        {loading && (
          <View style={styles.loadingContainer}>
            <Animated.View
              style={[
                styles.loadingOrb,
                {
                  transform: [{ scale: pulseAnim }],
                },
              ]}
            />
            <Text style={styles.loadingText}>Analyzing your sleep...</Text>
          </View>
        )}

        {!loading && !latestEntry && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>📊</Text>
            <Text style={styles.emptyStateTitle}>No Data Yet</Text>
            <Text style={styles.emptyStateText}>
              Start journaling your sleep to receive personalized AI-powered insights and
              recommendations.
            </Text>
          </View>
        )}

        {!loading && error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorIcon}>⚠️</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {!loading && report && latestEntry && (
          <Animated.View style={[styles.reportContainer, { opacity: fadeAnim }]}>
            {/* Entry Summary Card */}
            <View style={styles.entryCard}>
              <Text style={styles.entryDate}>{formatDate(latestEntry.date)}</Text>
              <View style={styles.entryMeta}>
                <View style={styles.starsContainer}>
                  {renderStars(latestEntry.sleepQuality)}
                </View>
                <Text style={styles.moodEmoji}>{getMoodEmoji(latestEntry.wakingMood)}</Text>
              </View>
            </View>

            {/* Sleep Summary */}
            <View style={styles.reportCard}>
              <View style={styles.reportCardHeader}>
                <Text style={styles.reportCardIcon}>📋</Text>
                <Text style={styles.reportCardTitle}>Sleep Summary</Text>
              </View>
              <Text style={styles.reportCardContent}>{report.summary}</Text>
            </View>

            {/* AI Insight */}
            <View style={styles.reportCard}>
              <View style={styles.reportCardHeader}>
                <Text style={styles.reportCardIcon}>🧠</Text>
                <Text style={styles.reportCardTitle}>AI Insight</Text>
              </View>
              <Text style={styles.reportCardContent}>{report.insight}</Text>
            </View>

            {/* Personalized Tip */}
            <View style={[styles.reportCard, styles.tipCard]}>
              <View style={styles.reportCardHeader}>
                <Text style={styles.reportCardIcon}>💡</Text>
                <Text style={styles.reportCardTitle}>Personalized Tip</Text>
              </View>
              <Text style={styles.reportCardContent}>{report.tip}</Text>
            </View>

            <Text style={styles.timestamp}>
              Generated {new Date(report.generatedAt).toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
              })}
            </Text>
          </Animated.View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function getMoodEmoji(mood: string): string {
  const moods: Record<string, string> = {
    refreshed: '😊',
    groggy: '😴',
    anxious: '😟',
    neutral: '😐',
  };
  return moods[mood] || '😐';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    ...typography.title,
    fontSize: 36,
    color: colors.accent,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.bodySecondary,
    color: colors.textTertiary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl * 2,
  },
  loadingOrb: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.round,
    backgroundColor: colors.accent,
    opacity: 0.4,
    marginBottom: spacing.lg,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl * 2,
    paddingHorizontal: spacing.xl,
  },
  emptyStateIcon: {
    fontSize: 80,
    marginBottom: spacing.lg,
  },
  emptyStateTitle: {
    ...typography.heading,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  emptyStateText: {
    ...typography.bodySecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  errorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
  },
  reportContainer: {
    gap: spacing.md,
  },
  entryCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  entryDate: {
    ...typography.subheading,
    fontSize: 16,
    marginBottom: spacing.sm,
  },
  entryMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
  },
  star: {
    fontSize: 16,
    marginRight: 2,
  },
  moodEmoji: {
    fontSize: 24,
  },
  reportCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    ...shadows.sm,
  },
  tipCard: {
    backgroundColor: colors.coral + '10',
    borderColor: colors.coral + '40',
  },
  reportCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  reportCardIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  reportCardTitle: {
    ...typography.subheading,
    fontSize: 18,
  },
  reportCardContent: {
    ...typography.body,
    lineHeight: 24,
    color: colors.textSecondary,
  },
  timestamp: {
    ...typography.caption,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
