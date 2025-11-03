import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Animated,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, borderRadius, shadows } from '@/constants/theme';
import { storageUtils } from '@/utils/storage';
import { JournalEntry, BedtimeHabit, WakingMood } from '@/types/journal';

const BEDTIME_HABITS: BedtimeHabit[] = [
  'Used Phone in Bed',
  'Read a Book',
  'Late Caffeine',
  'Meditated',
  'Exercised',
  'Had Alcohol',
];

const MOODS: { value: WakingMood; emoji: string; label: string }[] = [
  { value: 'refreshed', emoji: '😊', label: 'Refreshed' },
  { value: 'groggy', emoji: '😴', label: 'Groggy' },
  { value: 'anxious', emoji: '😟', label: 'Anxious' },
  { value: 'neutral', emoji: '😐', label: 'Neutral' },
];

export default function NewEntryScreen() {
  const router = useRouter();
  const [sleepQuality, setSleepQuality] = useState(0);
  const [selectedHabits, setSelectedHabits] = useState<BedtimeHabit[]>([]);
  const [notes, setNotes] = useState('');
  const [wakingMood, setWakingMood] = useState<WakingMood>('neutral');
  const [saving, setSaving] = useState(false);

  const starAnimations = useRef(Array.from({ length: 5 }, () => new Animated.Value(0))).current;

  useEffect(() => {
    // Animate stars on mount
    Animated.stagger(
      100,
      starAnimations.map((anim) =>
        Animated.spring(anim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 50,
          friction: 7,
        })
      )
    ).start();
  }, [starAnimations]);

  const toggleHabit = (habit: BedtimeHabit) => {
    setSelectedHabits((prev) =>
      prev.includes(habit) ? prev.filter((h) => h !== habit) : [...prev, habit]
    );
  };

  const handleSave = async () => {
    if (sleepQuality === 0) {
      Alert.alert('Missing Information', 'Please rate your sleep quality before saving.');
      return;
    }

    setSaving(true);

    try {
      const entry: JournalEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        sleepQuality,
        bedtimeHabits: selectedHabits,
        notes: notes.trim(),
        wakingMood,
        createdAt: Date.now(),
      };

      await storageUtils.saveEntry(entry);
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save entry. Please try again.');
      console.error('Error saving entry:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Entry</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Sleep Quality */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>How was your sleep?</Text>
            <View style={styles.starsRow}>
              {starAnimations.map((anim, index) => (
                <Animated.View
                  key={index}
                  style={{
                    transform: [
                      {
                        scale: anim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, 1],
                        }),
                      },
                    ],
                  }}
                >
                  <TouchableOpacity
                    onPress={() => setSleepQuality(index + 1)}
                    style={styles.starButton}
                  >
                    <Text style={styles.starIcon}>
                      {index < sleepQuality ? '⭐' : '☆'}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </View>

          {/* Bedtime Habits */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Bedtime Habits</Text>
            <View style={styles.habitsContainer}>
              {BEDTIME_HABITS.map((habit) => {
                const isSelected = selectedHabits.includes(habit);
                return (
                  <TouchableOpacity
                    key={habit}
                    style={[styles.habitTag, isSelected && styles.habitTagSelected]}
                    onPress={() => toggleHabit(habit)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.habitTagText, isSelected && styles.habitTagTextSelected]}>
                      {habit}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Dream & Notes */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Dream & Notes Journal</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Describe your dreams, how you feel, or anything notable about your sleep..."
              placeholderTextColor={colors.textTertiary}
              multiline
              numberOfLines={6}
              value={notes}
              onChangeText={setNotes}
              textAlignVertical="top"
            />
          </View>

          {/* Waking Mood */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Waking Mood</Text>
            <View style={styles.moodsContainer}>
              {MOODS.map((mood) => {
                const isSelected = wakingMood === mood.value;
                return (
                  <TouchableOpacity
                    key={mood.value}
                    style={[styles.moodButton, isSelected && styles.moodButtonSelected]}
                    onPress={() => setWakingMood(mood.value)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                    <Text
                      style={[styles.moodLabel, isSelected && styles.moodLabelSelected]}
                    >
                      {mood.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.saveButton, saving && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>{saving ? 'Saving...' : 'Save Entry'}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: colors.textSecondary,
    fontWeight: '300',
  },
  headerTitle: {
    ...typography.heading,
    fontSize: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.subheading,
    fontSize: 18,
    marginBottom: spacing.md,
    color: colors.accent,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  starButton: {
    padding: spacing.sm,
  },
  starIcon: {
    fontSize: 42,
  },
  habitsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  habitTag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.cardBorder,
  },
  habitTagSelected: {
    backgroundColor: colors.accent + '20',
    borderColor: colors.accent,
  },
  habitTagText: {
    ...typography.body,
    fontSize: 14,
    color: colors.textSecondary,
  },
  habitTagTextSelected: {
    color: colors.accent,
    fontWeight: '600',
  },
  notesInput: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    color: colors.text,
    minHeight: 140,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  moodsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  moodButton: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.cardBorder,
  },
  moodButtonSelected: {
    backgroundColor: colors.coral + '15',
    borderColor: colors.coral,
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  moodLabel: {
    ...typography.bodySecondary,
    fontSize: 12,
    color: colors.textSecondary,
  },
  moodLabelSelected: {
    color: colors.coral,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: colors.coral,
    paddingVertical: spacing.md + 2,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginTop: spacing.lg,
    ...shadows.md,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    ...typography.subheading,
    color: colors.background,
    fontWeight: '700',
  },
});
