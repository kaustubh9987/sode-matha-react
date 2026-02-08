import React, { useMemo, useState } from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';
import { supportedLocales } from '../services/languageService';
import type { LocaleCode } from '../services/languageService';
import LanguageBottomSheet from '../components/LanguageBottomSheet';

const welcomeBg = require('../../assets/welcome_bg.png');

export default function WelcomeScreen() {
  const navigation = useNavigation();
  const { translate, locale, setLocale } = useLanguage();
  const [sheetOpen, setSheetOpen] = useState(false);

  const localeLabel = useMemo(() => {
    const match = supportedLocales.find((l) => l.code === locale);
    return match?.native ?? locale?.toUpperCase?.() ?? 'EN';
  }, [locale]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ImageBackground source={welcomeBg} style={styles.bg} resizeMode="cover">
        <Pressable style={styles.langPill} onPress={() => setSheetOpen(true)}>
          <Text style={styles.langPillText}>{localeLabel}</Text>
          <Text style={styles.langPillChevron}>⌄</Text>
        </Pressable>

        <View style={styles.fixedContent}>
          <View style={styles.spacer} />

          <View style={styles.content}>
            <Text style={styles.title1}>{translate('heritage_plus')}</Text>
            <Text style={styles.title2}>{translate('spiritual_foundation')}</Text>
            <Text style={styles.subtitle}>{translate('welcome_subtitle')}</Text>
            <Pressable style={styles.nextButton} onPress={() => (navigation as any).navigate('Login')}>
              <Text style={styles.nextButtonText}>{translate('next') || 'Next'}</Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>

      <LanguageBottomSheet
        visible={sheetOpen}
        selected={locale}
        title={translate('choose_language') || 'Choose your language'}
        onClose={() => setSheetOpen(false)}
        onSelect={async (code) => {
          setSheetOpen(false);
          await setLocale(code as LocaleCode);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ivoryBackground },
  bg: { flex: 1 },
  langPill: {
    position: 'absolute',
    top: 8,
    right: 12,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.ivoryBackground + 'F0',
    borderWidth: 1.5,
    borderColor: Colors.primaryGold + '80',
  },
  langPillText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textDark,
  },
  langPillChevron: {
    marginLeft: 8,
    fontSize: 16,
    color: Colors.textMuted,
  },
  fixedContent: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 52,
    paddingBottom: 40,
    alignItems: 'center',
  },
  spacer: {
    height: 382,
  },
  content: {
    width: '100%',
    paddingBottom: 24,
    marginTop: 10,
  },
  title1: {
    fontSize: 36,
    fontWeight: '600',
    color: Colors.primaryGold,
    textAlign: 'center',
    letterSpacing: 1.2,
    lineHeight: 43,
  },
  title2: {
    fontSize: 36,
    fontWeight: '600',
    color: Colors.primaryGold,
    textAlign: 'center',
    letterSpacing: 1.2,
    lineHeight: 43,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 26,
    marginTop: 16,
  },
  nextButton: {
    marginTop: 21,
    height: 56,
    backgroundColor: Colors.primaryGold,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: 1.5,
  },
});
