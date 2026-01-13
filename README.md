# 🌱 EcoChamp - Gamified Carbon Footprint Tracker

**Your Carbon, Your Score, Our Planet**

EcoChamp is a React Native mobile app that turns carbon footprint reduction into an engaging, competitive game. Track your environmental impact through daily activities and compete with friends while saving the planet.

## ✨ Features

### 🎯 MVP Features (v1.0)

1. **Automated Carbon Tracking**
   - Commute detection (car, public transport, bike, walk)
   - Meal carbon calculator (vegan, vegetarian, meat)
   - Manual entry for flights and energy usage
   - Real-time carbon footprint calculations

2. **Gamification Core**
   - Daily streaks for consistent tracking
   - Badge system with achievements
   - EcoPoints reward system
   - Level progression (Eco Novice → Planet Protector)
   - Carbon score (0-100 rating)

3. **Social Features**
   - Community challenges
   - Neighborhood leaderboards
   - Friend challenges
   - Achievement sharing

4. **Visualizations**
   - Carbon shadow visualization
   - Tree equivalent calculator
   - Impact statistics (trees saved, miles driven, etc.)
   - AR visualization (coming soon)

5. **Personalized Dashboard**
   - Daily carbon score
   - Progress tracking over time
   - Personalized reduction tips
   - Impact stats and metrics

## 🛠️ Tech Stack

- **Frontend**: React Native (Expo) with TypeScript
- **State Management**: Zustand
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **Navigation**: Expo Router with Tab Navigation
- **Maps & Location**: React Native Maps, Expo Location
- **Styling**: React Native StyleSheet with custom theme system
- **Icons**: Expo Vector Icons (Ionicons)
- **Storage**: Expo SecureStore (for auth tokens)

## 📦 Installation

1. **Clone the repository**
   ```bash
   cd ecochamp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on your device**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## 📱 Project Structure

```
ecochamp/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Dashboard screen
│   │   ├── track.tsx          # Activity tracking screen
│   │   ├── challenges.tsx     # Challenges & leaderboards
│   │   ├── ar.tsx             # AR visualization screen
│   │   └── profile.tsx        # User profile & settings
│   └── _layout.tsx            # Root layout
├── components/
│   ├── common/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── ProgressBar.tsx
│   ├── gamification/          # Gamification components
│   │   ├── LevelDisplay.tsx
│   │   └── StreakDisplay.tsx
│   └── tracking/              # Activity tracking components
│       ├── ActivityCard.tsx
│       └── QuickAddButton.tsx
├── constants/
│   ├── Theme.ts               # Colors, spacing, typography
│   └── Constants.ts           # App constants, badges, levels
├── services/
│   └── locationService.ts     # Location tracking & commute detection
├── store/
│   └── useStore.ts            # Zustand state management
└── utils/
    ├── carbonCalculator.ts    # Carbon emission calculations
    └── formatters.ts          # Data formatting utilities
```

## 🎮 Gamification System

### Levels
- **Level 1-2**: Eco Novice (Basic tracking)
- **Level 3**: Green Starter (Challenges, badges)
- **Level 4**: Eco Warrior (Leaderboards, friends)
- **Level 5**: Green Guardian (AR visualizations)
- **Level 6**: Climate Champion (Create challenges)
- **Level 7+**: Planet Protector (All features, mentor status)

### Badges
- 🌿 Green Commuter (7 days biking/walking)
- ⚡ Energy Saver (10% energy reduction)
- 🏪 Local Hero (30 days local shopping)
- 🔥 Streak Master (30 day streak)
- 🏆 Carbon Champion (100kg CO2 saved/month)

### Points System
- 10 points per kg CO2 saved
- Bonus points for badges (50 points)
- Level-up unlocks new features

## 🔢 Carbon Calculation

The app uses industry-standard carbon emission factors:

- **Car**: 0.21 kg CO2/km
- **Public Transport**: 0.04 kg CO2/km
- **Bike/Walk**: 0 kg CO2
- **Vegan Meal**: 0.5 kg CO2
- **Vegetarian Meal**: 1.2 kg CO2
- **Meat Meal**: 3.5 kg CO2
- **Short Flight**: 150 kg CO2
- **Medium Flight**: 350 kg CO2
- **Long Flight**: 700 kg CO2
- **Electricity**: 0.5 kg CO2/kWh
- **Gas**: 2.0 kg CO2/therm

## 🎨 Brand Colors

- **Primary (Forest Green)**: #2E8B57
- **Secondary (Solar Yellow)**: #FFD700
- **Accent (Ocean Blue)**: #1E90FF
- **Success**: #10B981
- **Warning**: #F59E0B
- **Error**: #EF4444

## 📊 Key Features Implementation

### State Management
The app uses Zustand for lightweight, performant state management:
- User data (level, points, streaks, badges)
- Activity tracking (carbon calculations, timestamps)
- Challenges and leaderboards
- Daily/weekly/monthly carbon stats

### Carbon Calculator
Comprehensive carbon calculation service that:
- Calculates emissions based on activity type and amount
- Provides equivalent metrics (trees, miles, cars)
- Generates carbon scores (0-100)
- Converts CO2 savings to EcoPoints

### Location Services
Location tracking service for:
- Commute detection (GPS-based)
- Distance calculation
- Transportation mode detection (simplified)
- Background location tracking (ready for implementation)

## 🚀 Roadmap

### Phase 2 (Months 4-6)
- [ ] Receipt scanning for grocery carbon calculation
- [ ] Enhanced AR visualization with Three.js
- [ ] Integration with smart home devices
- [ ] Push notifications for daily goals

### Phase 3 (Months 7-12)
- [ ] Corporate dashboard for employee challenges
- [ ] Carbon offset marketplace
- [ ] Municipal data integration
- [ ] Advanced analytics and insights
- [ ] Social media sharing templates

## 🧪 Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
# iOS
eas build --platform ios

# Android
eas build --platform android
```

### Code Style
The project uses ESLint with Expo's recommended configuration. Run:
```bash
npm run lint
```

## 📝 Environment Setup

### Backend Setup (Optional but Recommended)

The app works offline by default, but you can enable Supabase backend for data persistence and sync:

1. **Create a Supabase project** at [supabase.com](https://supabase.com)
2. **Get your API keys** from Supabase dashboard
3. **Create `.env` file** in the `ecochamp` folder:
   ```
   EXPO_PUBLIC_SUPABASE_URL=your-project-url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
4. **Run the database schema** from `DATABASE_SCHEMA.sql` in Supabase SQL Editor
5. See `BACKEND_SETUP.md` for detailed instructions

**Note:** The app works perfectly without backend (stores data locally). Backend enables cloud sync and multi-device access.

## 🤝 Contributing

This is a client project. For contributions, please contact the project maintainer.

## 📄 License

Private project - All rights reserved

## 🙏 Acknowledgments

- Carbon emission factors from EPA and other environmental agencies
- Design inspiration from sustainable living apps
- React Native and Expo communities

---

**Built with ❤️ for a greener planet** 🌍
