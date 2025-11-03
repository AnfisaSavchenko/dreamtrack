import { JournalEntry, SleepReport } from '@/types/journal';

const NEWELL_API_URL = process.env.EXPO_PUBLIC_NEWELL_API_URL || 'https://newell.fastshot.ai';
const PROJECT_ID = process.env.EXPO_PUBLIC_PROJECT_ID || '023da217-f41f-4352-a65c-732fb81e00e8';

interface NewellTextRequest {
  project_id: string;
  prompt: string;
  model?: string;
  max_tokens?: number;
  temperature?: number;
  inject_branding?: boolean;
}

function buildSleepAnalysisPrompt(entry: JournalEntry): string {
  const moodEmoji = {
    refreshed: '😊 Refreshed',
    groggy: '😴 Groggy',
    anxious: '😟 Anxious',
    neutral: '😐 Neutral',
  };

  const prompt = `You are a sleep wellness expert analyzing a user's sleep journal entry. Provide a comprehensive yet concise sleep report.

Sleep Journal Entry:
- Date: ${new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
- Sleep Quality: ${entry.sleepQuality}/5 stars
- Bedtime Habits: ${entry.bedtimeHabits.length > 0 ? entry.bedtimeHabits.join(', ') : 'None recorded'}
- Waking Mood: ${moodEmoji[entry.wakingMood]}
- Notes: ${entry.notes || 'No notes provided'}

Generate a report with EXACTLY three sections separated by "|||":

1. Sleep Summary: A 1-2 sentence overview of the key sleep factors from this night.
2. AI Insight: A 2-3 sentence analysis identifying patterns or connections between habits, mood, and sleep quality. Be specific and reference the actual data.
3. Personalized Tip: One actionable, friendly, and specific recommendation to improve sleep based on the insight.

Format: SUMMARY|||INSIGHT|||TIP

Keep it warm, encouraging, and conversational. Use "you" and "your" to make it personal.`;

  return prompt;
}

export async function generateSleepReport(entry: JournalEntry): Promise<SleepReport> {
  try {
    const prompt = buildSleepAnalysisPrompt(entry);

    const response = await fetch(`${NEWELL_API_URL}/v1/generate/text`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        project_id: PROJECT_ID,
        prompt,
        max_tokens: 500,
        temperature: 0.7,
      } as NewellTextRequest),
    });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error('Project validation failed. Please check your API configuration.');
      }
      throw new Error(`AI API error: ${response.status}`);
    }

    const text = await response.text();

    // Parse the response
    const parts = text.split('|||').map(p => p.trim());

    if (parts.length !== 3) {
      // Fallback if format is not as expected
      return {
        entryId: entry.id,
        summary: 'Your sleep analysis is being processed.',
        insight: text.substring(0, 200),
        tip: 'Try maintaining consistent sleep and wake times to improve your sleep quality.',
        generatedAt: Date.now(),
      };
    }

    return {
      entryId: entry.id,
      summary: parts[0],
      insight: parts[1],
      tip: parts[2],
      generatedAt: Date.now(),
    };
  } catch (error) {
    console.error('Error generating sleep report:', error);

    // Provide a helpful fallback report
    return {
      entryId: entry.id,
      summary: `You rated your sleep ${entry.sleepQuality}/5 stars and woke up feeling ${entry.wakingMood}.`,
      insight: 'We noticed you logged your sleep patterns. Consistent tracking helps identify what works best for you.',
      tip: 'Keep journaling your sleep experiences to discover your personal sleep patterns over time.',
      generatedAt: Date.now(),
    };
  }
}
