import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';
import { supportedLocales } from '../services/languageService';
import type { LocaleCode } from '../services/languageService';
import LanguageBottomSheet from '../components/LanguageBottomSheet';

const logo = require('../../assets/logosode.png');

export default function LanguageSelectionScreen() {
  const navigation = useNavigation();
  const { translate, setLocale } = useLanguage();
  const [selected, setSelected] = useState<LocaleCode | null>(null);
  const [loading, setLoading] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const selectedLabel = useMemo(() => {
    if (!selected) return translate('choose_language') || 'Choose your language';
    const match = supportedLocales.find((l) => l.code === selected);
    return match ? `${match.native} (${match.name})` : selected;
  }, [selected, translate]);

  const handleContinue = async () => {
    if (!selected) return;
    setLoading(true);
    try {
      (navigation as any).replace('Welcome');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>
        {translate('choose_language') || 'Choose your language'}
      </Text>
      <Pressable style={styles.selectButton} onPress={() => setSheetOpen(true)}>
        <Text style={styles.selectButtonText}>{selectedLabel}</Text>
        <Text style={styles.chevron}>⌄</Text>
      </Pressable>
      <Pressable
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleContinue}
        disabled={loading || !selected}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{translate('next') || 'Next'}</Text>
        )}
      </Pressable>

      <LanguageBottomSheet
        visible={sheetOpen}
        selected={selected}
        title={translate('choose_language') || 'Choose your language'}
        onClose={() => setSheetOpen(false)}
        onSelect={async (code) => {
          setSelected(code);
          setSheetOpen(false);
          // Apply language immediately so subsequent screens render translated.
          await setLocale(code);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ivoryBackground,
    paddingHorizontal: 24,
    paddingVertical: 32,
    justifyContent: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.textDark,
    textAlign: 'center',
    marginBottom: 40,
  },
  selectButton: {
    height: 56,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.primaryGold,
    backgroundColor: Colors.ivory,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 48,
  },
  selectButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textDark,
  },
  chevron: {
    marginLeft: 10,
    fontSize: 18,
    color: Colors.textMuted,
  },
  button: {
    height: 56,
    backgroundColor: Colors.primaryGold,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});
