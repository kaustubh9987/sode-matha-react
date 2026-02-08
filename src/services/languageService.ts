import AsyncStorage from '@react-native-async-storage/async-storage';

const LANGUAGE_KEY = 'selected_language';
const DEFAULT_LANGUAGE = 'en';

// Load locale JSON files - React Native requires static require
const localeStrings: Record<string, Record<string, string>> = {
  en: require('../../assets/lang/en.json'),
  kn: require('../../assets/lang/kn.json'),
  hi: require('../../assets/lang/hi.json'),
  mr: require('../../assets/lang/mr.json'),
  ta: require('../../assets/lang/ta.json'),
  ml: require('../../assets/lang/ml.json'),
};

export type LocaleCode = 'en' | 'kn' | 'hi' | 'mr' | 'ta' | 'ml';

export const getStoredLanguage = async (): Promise<LocaleCode | null> => {
  try {
    const saved = await AsyncStorage.getItem(LANGUAGE_KEY);
    if (saved && localeStrings[saved]) return saved as LocaleCode;
    return null;
  } catch {
    return null;
  }
};

export const setStoredLanguage = async (code: LocaleCode): Promise<void> => {
  await AsyncStorage.setItem(LANGUAGE_KEY, code);
};

export const hasLanguageSelected = async (): Promise<boolean> => {
  try {
    const saved = await getStoredLanguage();
    return saved != null;
  } catch {
    return false;
  }
};

export const getStrings = (locale: string): Record<string, string> => {
  return localeStrings[locale] || localeStrings[DEFAULT_LANGUAGE] || {};
};

export const translate = (locale: string, key: string): string => {
  const strings = getStrings(locale);
  return strings[key] ?? key;
};

export const supportedLocales: { code: LocaleCode; name: string; native: string }[] = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
];
