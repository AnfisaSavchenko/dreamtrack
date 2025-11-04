import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/theme';
import { storageUtils } from '@/utils/storage';
import { JournalEntry } from '@/types/journal';

export default function JournalScreen() {
  const router = useRouter();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadEntries = async () => {
    const loadedEntries = await storageUtils.getEntries();
    setEntries(loadedEntries);
  };

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadEntries();
    setRefreshing(false);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Text key={i} style={styles.star}>
        {i < rating ? '⭐' : '☆'}
      </Text>
    ));
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const renderEntry = ({ item }: { item: JournalEntry }) => {
    const date = new Date(item.date);
    const formattedDate = date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    return (
      <TouchableOpacity style={styles.entryCard} activeOpacity={0.7}>
        <View style={styles.entryHeader}>
          <Text style={styles.entryDate}>{formattedDate}</Text>
          <View style={styles.starsContainer}>{renderStars(item.sleepQuality)}</View>
        </View>

        {item.notes && (
          <Text style={styles.entryPreview}>{truncateText(item.notes, 120)}</Text>
        )}

        <View style={styles.entryFooter}>
          {item.bedtimeHabits.length > 0 && (
            <View style={styles.habitBadge}>
              <Text style={styles.habitBadgeText}>
                {item.bedtimeHabits.length} habit{item.bedtimeHabits.length > 1 ? 's' : ''}
              </Text>
            </View>
          )}
          <Text style={styles.moodText}>{getMoodEmoji(item.wakingMood)}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dreamtrack</Text>
        <Text style={styles.headerSubtitle}>Your Sleep Journal</Text>
      </View>

      {entries.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateIcon}>🌙</Text>
          <Text style={styles.emptyStateTitle}>Start Your Sleep Journey</Text>
          <Text style={styles.emptyStateText}>
            Track your first night&apos;s sleep to begin understanding your patterns and improving your
            rest.
          </Text>
        </View>
      ) : (
        <FlatList
          data={entries}
          renderItem={renderEntry}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.accent}
            />
          }
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/new-entry')}
        activeOpacity={0.8}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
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
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
  },
  entryCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    ...shadows.sm,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  entryDate: {
    ...typography.subheading,
    fontSize: 16,
  },
  starsContainer: {
    flexDirection: 'row',
  },
  star: {
    fontSize: 16,
    marginLeft: 2,
  },
  entryPreview: {
    ...typography.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  entryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  habitBadge: {
    backgroundColor: colors.backgroundSecondary,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.sm,
  },
  habitBadgeText: {
    ...typography.caption,
    color: colors.accent,
    fontWeight: '600',
  },
  moodText: {
    fontSize: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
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
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xxl,
    width: 64,
    height: 64,
    borderRadius: borderRadius.round,
    backgroundColor: colors.coral,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.lg,
  },
  fabIcon: {
    fontSize: 32,
    color: colors.background,
    fontWeight: '300',
    marginTop: -2,
  },
});
