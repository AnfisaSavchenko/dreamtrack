export const colors = {
  // Primary Background - Deep indigo blue
  background: '#1a1a2e',
  backgroundSecondary: '#16213e',

  // Accents - Soft lavender
  accent: '#b8a4d4',
  accentLight: '#d4c7e8',

  // Text & Icons - Moonlight silver
  text: '#e8e8f0',
  textSecondary: '#a8a8b8',
  textTertiary: '#787888',

  // Primary Buttons/CTAs - Gentle, warm coral
  coral: '#ff8a80',
  coralLight: '#ffb8b0',
  coralDark: '#ff5252',

  // Card backgrounds
  card: '#252541',
  cardBorder: '#3a3a5a',

  // Status colors
  success: '#81c784',
  warning: '#ffb74d',
  error: '#e57373',

  // Mood colors
  moodRefreshed: '#81c784',
  moodGroggy: '#9e9e9e',
  moodAnxious: '#ffb74d',
  moodNeutral: '#64b5f6',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  round: 9999,
};

export const typography = {
  title: {
    fontSize: 32,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    color: colors.text,
  },
  heading: {
    fontSize: 24,
    fontWeight: '600' as const,
    letterSpacing: -0.3,
    color: colors.text,
  },
  subheading: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: colors.text,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    color: colors.text,
    lineHeight: 24,
  },
  bodySecondary: {
    fontSize: 14,
    fontWeight: '400' as const,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    color: colors.textTertiary,
    lineHeight: 16,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 8,
  },
};
