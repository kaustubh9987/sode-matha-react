# Sode Matha – React Native App

Bare React Native project (no Expo) converted from the Flutter temple management app.

## Setup

1. **Install dependencies** (already done if you ran npm install):
   ```bash
   cd sodeproject
   npm install
   ```

2. **Run on Android**:
   ```bash
   npm run android
   ```
   Ensure an Android emulator is running or a device is connected.

3. **Run on iOS** (macOS only):
   ```bash
   cd ios && pod install && cd ..
   npm run ios
   ```

4. **Start Metro** (in a separate terminal if needed):
   ```bash
   npm start
   ```

## Project structure

- `App.tsx` – Root component with `LanguageProvider` and `RootNavigator`
- `src/context/LanguageContext.tsx` – Language state and translations
- `src/services/languageService.ts` – Locale persistence (AsyncStorage) and JSON locale loading
- `src/services/panchangaLoader.ts` – Panchanga and festivals data from assets
- `src/navigation/RootNavigator.tsx` – Root stack: Language Selection → Welcome → Main
- `src/navigation/MainNavigator.tsx` – Main stack + bottom tabs (Home, Panchanga, Events, Seva, Contact) and drawer
- `src/screens/` – All screens (LanguageSelection, Welcome, Home, Panchanga, Events, Seva, Contact, Gosevaa, OnlineSeva, EKanike, DailySeva, DailyDeities, Placeholder)
- `src/components/` – AppHeader, TempleDrawer, PeetadhipathiPanel
- `src/constants/colors.ts` – App color constants
- `src/models/panchangaModel.ts` – Panchanga data types
- `assets/` – Images and JSON (lang, data) copied from Flutter project

## Features

- Multi-language support (en, kn, hi, mr, ta, ml) with persistence
- Welcome flow: Language Selection → Welcome → Main (tabs + drawer)
- Bottom tabs: Home, Panchanga, Events, Seva, Contact Us
- Drawer: About, Gallery, Events, Seva (Gosevaa, Online Seva, e-Kanike, Daily Seva), Contact
- Panchanga calendar with month navigation and day details from `assets/data/panchanga.json` and `assets/data/festivals.json`
- Themed UI (gold, ivory, maroon) matching the Flutter app

## Packages

- `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs` – Navigation
- `react-native-screens`, `react-native-safe-area-context` – Required by React Navigation
- `@react-native-async-storage/async-storage` – Language preference persistence

No Expo; use `npx react-native run-android` / `run-ios` to run.
