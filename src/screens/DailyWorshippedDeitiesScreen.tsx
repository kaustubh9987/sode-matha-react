import React from 'react';
import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../constants/colors';

const headerImg = require('../../assets/daily_deities_header.png');
const bgImage = require('../../assets/home_background.png');

const DEITIES = [
  { name: 'Sri Bhuvaraha', desc: 'Lord in the form of Varaha, the divine boar incarnation.' },
  { name: 'Sri Hayagriva', desc: 'Divine form with horse-head, bestower of knowledge.' },
  { name: 'Sri Vitthala', desc: 'Beloved deity of Pandharpur, standing on brick.' },
  { name: 'Lord Srinivasa with Sridevi and Bhudevi', desc: 'Preserver with consorts Lakshmi and Bhudevi.' },
  { name: 'Pacche Vitthala', desc: 'Green form of Lord Vitthala.' },
  { name: 'Sri Hayagriva', desc: 'Revered as the god of wisdom and learning.' },
];

export default function DailyWorshippedDeitiesScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <ImageBackground source={bgImage} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>Daily Worshipped Deities</Text>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Image source={headerImg} style={styles.heroImg} resizeMode="cover" />
        <View style={styles.overlay}>
          <Text style={styles.overlayTitle}>Sodematha</Text>
          <Text style={styles.overlaySub}>Daily Worshipped Deities</Text>
        </View>
        <View style={styles.grid}>
          {DEITIES.map((d, i) => (
            <View key={i} style={styles.card}>
              <View style={styles.cardImage} />
              <Text style={styles.cardName}>{d.name}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>
                {d.desc}
              </Text>
              <Text style={styles.readMore}>Read More</Text>
            </View>
          ))}
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.cardGradientBottom },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    backgroundColor: Colors.ivory,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  backBtn: { padding: 12 },
  backText: { fontSize: 24, color: Colors.primaryGold, fontWeight: '600' },
  title: { fontSize: 18, fontWeight: '600', color: Colors.textDark, flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 24 },
  heroImg: {
    width: '100%',
    height: 260,
    backgroundColor: Colors.maroon,
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 180,
    alignItems: 'center',
  },
  overlayTitle: { fontSize: 22, fontWeight: '800', color: Colors.softGold },
  overlaySub: { fontSize: 16, fontWeight: '600', color: '#fff', marginTop: 4 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 16,
  },
  card: {
    width: '47%',
    backgroundColor: Colors.cardGradientTop,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
    overflow: 'hidden',
  },
  cardImage: {
    height: 80,
    backgroundColor: Colors.primaryGold + '20',
    borderRadius: 8,
    marginBottom: 8,
  },
  cardName: { fontSize: 14, fontWeight: '700', color: Colors.textDark },
  cardDesc: { fontSize: 12, color: Colors.textMuted, marginTop: 4 },
  readMore: { fontSize: 12, fontWeight: '600', color: Colors.primaryGold, marginTop: 8 },
});
