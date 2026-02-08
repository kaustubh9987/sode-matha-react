import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';

const logo = require('../../assets/logosode.png');

export default function AppHeader({ onMenuPress }: { onMenuPress: () => void }) {
  const { translate } = useLanguage();

  return (
    <View style={styles.container}>
      <Pressable onPress={onMenuPress} style={styles.menuBtn} hitSlop={12}>
        <Text style={styles.icon}>☰</Text>
      </Pressable>
      <View style={styles.titleRow}>
        <Image source={logo} style={styles.logo} resizeMode="contain" />
        <Text style={styles.title}>{translate('sode_matha')}</Text>
      </View>
      <Pressable style={styles.notifBtn} hitSlop={12}>
        <Text style={styles.icon}>🔔</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.ivory,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  menuBtn: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
    color: Colors.primaryGold,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 32,
    height: 32,
    marginRight: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textDark,
  },
  notifBtn: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
