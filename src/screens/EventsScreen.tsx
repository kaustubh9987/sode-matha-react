import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';

export default function EventsScreen() {
  const { translate } = useLanguage();
  return (
    <View style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.icon}>📅</Text>
        <Text style={styles.title}>{translate('events_screen_heading')}</Text>
        <Text style={styles.subtitle}>{translate('screen_coming_soon')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ivoryBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: { alignItems: 'center', padding: 24 },
  icon: { fontSize: 64, marginBottom: 16 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textDark,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: Colors.inactive,
    marginTop: 8,
    textAlign: 'center',
  },
});
