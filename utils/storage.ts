import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntry, SleepReport } from '@/types/journal';

const ENTRIES_KEY = '@dreamtrack:entries';
const REPORTS_KEY = '@dreamtrack:reports';
const ONBOARDING_KEY = '@dreamtrack:onboarding_complete';

export const storageUtils = {
  // Onboarding
  async hasCompletedOnboarding(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(ONBOARDING_KEY);
      return value === 'true';
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      return false;
    }
  },

  async setOnboardingComplete(): Promise<void> {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    } catch (error) {
      console.error('Error setting onboarding complete:', error);
    }
  },

  // Journal Entries
  async getEntries(): Promise<JournalEntry[]> {
    try {
      const data = await AsyncStorage.getItem(ENTRIES_KEY);
      if (!data) return [];
      return JSON.parse(data);
    } catch (error) {
      console.error('Error loading entries:', error);
      return [];
    }
  },

  async saveEntry(entry: JournalEntry): Promise<void> {
    try {
      const entries = await this.getEntries();
      const updatedEntries = [entry, ...entries];
      await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(updatedEntries));
    } catch (error) {
      console.error('Error saving entry:', error);
      throw error;
    }
  },

  async getLatestEntry(): Promise<JournalEntry | null> {
    try {
      const entries = await this.getEntries();
      return entries.length > 0 ? entries[0] : null;
    } catch (error) {
      console.error('Error getting latest entry:', error);
      return null;
    }
  },

  // Sleep Reports
  async getReports(): Promise<SleepReport[]> {
    try {
      const data = await AsyncStorage.getItem(REPORTS_KEY);
      if (!data) return [];
      return JSON.parse(data);
    } catch (error) {
      console.error('Error loading reports:', error);
      return [];
    }
  },

  async saveReport(report: SleepReport): Promise<void> {
    try {
      const reports = await this.getReports();
      const updatedReports = [report, ...reports];
      await AsyncStorage.setItem(REPORTS_KEY, JSON.stringify(updatedReports));
    } catch (error) {
      console.error('Error saving report:', error);
      throw error;
    }
  },

  async getLatestReport(): Promise<SleepReport | null> {
    try {
      const reports = await this.getReports();
      return reports.length > 0 ? reports[0] : null;
    } catch (error) {
      console.error('Error getting latest report:', error);
      return null;
    }
  },
};
