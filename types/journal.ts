export type WakingMood = 'refreshed' | 'groggy' | 'anxious' | 'neutral';

export type BedtimeHabit =
  | 'Used Phone in Bed'
  | 'Read a Book'
  | 'Late Caffeine'
  | 'Meditated'
  | 'Exercised'
  | 'Had Alcohol';

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  sleepQuality: number; // 1-5
  bedtimeHabits: BedtimeHabit[];
  notes: string;
  wakingMood: WakingMood;
  createdAt: number; // timestamp
}

export interface SleepReport {
  entryId: string;
  summary: string;
  insight: string;
  tip: string;
  generatedAt: number;
}
