# Dreamtrack - Sleep Journal App

A high-end, professional React Native sleep journal application built with Expo.

## Features

### 🌙 Beautiful Dark-Mode Design
- Serene deep indigo blue background
- Soft lavender accents
- Moonlight silver text
- Warm coral call-to-action buttons
- Smooth fade animations between screens

### 📝 Sleep Journaling
- **Journal List Screen**: Scrollable list of past entries with:
  - Date stamps
  - Sleep quality ratings (1-5 stars)
  - Note previews
  - Quick mood indicators
  - Pull-to-refresh functionality

- **New Entry Form**: Comprehensive sleep tracking with:
  - Interactive 1-5 star rating (animated on load)
  - Bedtime habits selection (multiple tags)
  - Free-form dream & notes journal
  - Emoji-based waking mood selector
  - Form validation

### 🤖 AI-Powered Insights
- **My Report Screen**: Automatically generated daily sleep analysis
  - Beautiful loading animation (glowing orb)
  - AI-generated sleep summary
  - Pattern detection and insights
  - Personalized actionable tips

- Powered by **Newell AI** for intelligent sleep analysis

### 💾 Local Storage
- All data stored locally using AsyncStorage
- No cloud dependencies
- Privacy-first approach
- Persistent across app restarts

### 🎨 UI/UX Excellence
- Welcome screen with smooth animations
- Bottom tab navigation (Journal / My Report)
- Rounded card designs
- Generous spacing and typography
- Responsive layouts
- Pull-to-refresh on all list screens
- Haptic feedback opportunities

## Tech Stack

- **Framework**: Expo React Native
- **Language**: TypeScript
- **Navigation**: Expo Router (file-based)
- **Storage**: AsyncStorage
- **AI**: Newell AI API
- **Animations**: React Native Animated API

## Project Structure

```
app/
├── (tabs)/
│   ├── _layout.tsx       # Tab navigation
│   ├── index.tsx         # Journal list screen
│   └── report.tsx        # AI report screen
├── _layout.tsx           # Root layout
├── index.tsx             # Initial routing
├── welcome.tsx           # Onboarding screen
└── new-entry.tsx         # New journal entry form

constants/
└── theme.ts              # Design system (colors, typography, spacing)

types/
└── journal.ts            # TypeScript interfaces

utils/
└── storage.ts            # AsyncStorage wrapper

services/
└── ai.ts                 # Newell AI integration
```

## Environment Variables

Required environment variables (configured in `.env`):

```
EXPO_PUBLIC_NEWELL_API_URL=https://newell.fastshot.ai
EXPO_PUBLIC_PROJECT_ID=023da217-f41f-4352-a65c-732fb81e00e8
```

## Design System

### Colors
- Background: `#1a1a2e` (Deep indigo blue)
- Accent: `#b8a4d4` (Soft lavender)
- Text: `#e8e8f0` (Moonlight silver)
- CTA: `#ff8a80` (Warm coral)

### Typography
- Title: 32px, weight 700
- Heading: 24px, weight 600
- Subheading: 18px, weight 600
- Body: 16px, weight 400

### Spacing
- xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48

## Key Features Implementation

### Onboarding Flow
1. App checks if user has completed onboarding
2. Shows welcome screen on first launch
3. Smooth transition to main app

### Journal Entry Flow
1. User taps floating action button (coral +)
2. Modal screen with form slides up
3. Animated star rating component
4. Multi-select habit tags
5. Free-form text input
6. Mood selection with emojis
7. Save triggers navigation back with refresh

### AI Report Generation
1. Automatically fetches latest journal entry
2. Generates AI report using Newell API
3. Displays with beautiful animations
4. Caches reports to avoid regeneration
5. Pull-to-refresh to regenerate

## Testing

All code passes:
- ✅ TypeScript compilation (`npx tsc --noEmit`)
- ✅ ESLint checks (`npm run lint`)
- ✅ Clean code with no errors or warnings

## Development

The app is ready to run with Expo:

```bash
npx expo start
```

All routes are properly configured and the app follows Expo best practices.
