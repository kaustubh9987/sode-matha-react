import React from 'react';
import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../constants/colors';

const homeBg = require('../../assets/bg_contact_us.png');
const logo = require('../../assets/logosode.png');

const TIMINGS = [
  {
    temple: '🛕 Shri Ramatri Vikrama Temple',
    subtitle: 'Sode Matha',
    items: [
      { title: 'Ushaha Kaalapooja', time: '🕔 Morning: 5:00 AM – 5:30 AM' },
      { title: 'Mahapooja', time: '🕗 Morning: 8:00 AM – 8:30 AM' },
      { title: 'Night Pooja', time: '🌙 Evening: 6:00 PM – 6:30 PM' },
    ],
  },
  {
    temple: '🛕 Shri Vadirajaru Temple',
    subtitle: 'Sode Matha',
    items: [
      { title: 'Ushaha Kaalapooja', time: '🕠 Morning: 5:30 AM – 6:00 AM' },
      { title: 'Panchamruta Abhisheka', time: '🕖 Morning: 7:00 AM – 7:30 AM' },
      { title: 'Mahapooja', time: '🕣 Morning: 8:30 AM – 9:00 AM' },
      { title: 'Night Pooja', time: '🌙 Evening: 6:30 PM – 7:00 PM' },
    ],
  },
  {
    temple: '🔱 Shri Botorajara – Ratri Vishesha Pooja',
    subtitle: 'Sode Matha',
    items: [{ title: 'Night Pooja', time: '🌙 Evening: 7:00 PM – 7:30 PM' }],
  },
  {
    temple: '🍛 Anna Prasada',
    subtitle: 'Sode Matha',
    items: [
      { title: 'Lunch', time: '🍽️ 11:30 AM – 1:30 PM' },
      { title: 'Dinner', time: '🍽️ 7:30 PM – 9:00 PM' },
    ],
  },
];

export default function DailySevaTimingsScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <ImageBackground source={homeBg} style={styles.bg} resizeMode="cover">
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} style={styles.headerBackBtn}>
            <Text style={styles.headerBackText}>←</Text>
          </Pressable>
          <View style={styles.headerCenter}>
            <Image source={logo} style={styles.headerLogo} resizeMode="contain" />
            <Text style={styles.headerTitle}>Sode Matha</Text>
            <Text style={styles.headerSub}>Daily Seva Timings</Text>
            <View style={styles.headerLine} />
          </View>
        </View>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>POOJA TIMINGS</Text>
          </View>
          {TIMINGS.map((t, i) => (
            <View key={i} style={styles.card}>
              <Text style={styles.templeName}>{t.temple}</Text>
              <Text style={styles.templeSubtitle}>{t.subtitle}</Text>
              {t.items.map((item, j) => (
                <View key={j} style={styles.timingRow}>
                  <Text style={styles.timingTitle}>{item.title}</Text>
                  <Text style={styles.timingTime}>{item.time}</Text>
                </View>
              ))}
            </View>
          ))}
          <View style={{ height: 24 }} />
        </ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ivory },
  header: {
    height: 210,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 26, // bring "Sode Matha / Daily Seva Timings" further down
    paddingTop: 40,
  },
  headerBackBtn: {
    position: 'absolute',
    left: 8,
    top: 34,
    padding: 8,
  },
  headerBackText: { fontSize: 24, color: Colors.primaryGold, fontWeight: '600' },
  headerCenter: {
    alignItems: 'center',
  },
  headerLogo: { width: 64, height: 64, marginBottom: 10 },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FBE6A2', // lighter gold shade
    letterSpacing: 0.6,
  },
  headerSub: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginTop: 4,
  },
  headerLine: {
    width: 120,
    height: 3,
    backgroundColor: Colors.primaryGold,
    borderRadius: 999,
    marginTop: 8,
  },
  bg: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 24, paddingTop: 8 },
  section: {
    backgroundColor: Colors.primaryGold + '30',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#fff' },
  card: {
    backgroundColor: Colors.cardGradientTop, // light gold background instead of white
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.primaryGold + '70',
    padding: 16,
    marginBottom: 12,
  },
  templeName: { fontSize: 16, fontWeight: '700', color: Colors.textDark, marginBottom: 4 },
  templeSubtitle: { fontSize: 13, fontWeight: '500', color: Colors.textMuted, marginBottom: 10 },
  timingRow: { marginBottom: 10 },
  timingTitle: { fontSize: 14, fontWeight: '600', color: Colors.textDark },
  timingTime: { fontSize: 13, color: Colors.textMuted, marginTop: 2 },
});
