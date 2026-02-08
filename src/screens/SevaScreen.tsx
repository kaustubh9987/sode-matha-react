import React from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Colors } from '../constants/colors';

const bgSevas = require('../../assets/bg_sevas.png');
const imgGosevaa = require('../../assets/img_gosevaa.png');
const imgOnline = require('../../assets/img_online_seva.png');
const imgEkanike = require('../../assets/img_ekanike.png');
const imgDaily = require('../../assets/img_daily_seva.png');

const CARDS = [
  { key: 'Gosevaa', image: imgGosevaa, screen: 'Gosevaa' },
  { key: 'Online Seva', image: imgOnline, screen: 'OnlineSeva' },
  { key: 'e-Kanike', image: imgEkanike, screen: 'EKanike' },
  { key: 'Daily Seva', image: imgDaily, screen: 'DailySeva' },
];

export default function SevaScreen({ onSevaSelect }: { onSevaSelect: (screen: string) => void }) {
  return (
    <View style={styles.container}>
      <ImageBackground source={bgSevas} style={StyleSheet.absoluteFill} resizeMode="cover">
        <View style={styles.grid}>
          <View style={styles.row}>
            <SevaCard card={CARDS[0]} onPress={() => onSevaSelect(CARDS[0].screen)} />
            <SevaCard card={CARDS[1]} onPress={() => onSevaSelect(CARDS[1].screen)} />
          </View>
          <View style={styles.row}>
            <SevaCard card={CARDS[2]} onPress={() => onSevaSelect(CARDS[2].screen)} />
            <SevaCard card={CARDS[3]} onPress={() => onSevaSelect(CARDS[3].screen)} />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

function SevaCard({
  card,
  onPress,
}: {
  card: { key: string; image: number };
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.cardBorder}>
        <View style={styles.cardInner}>
          <Image source={card.image} style={styles.cardImage} resizeMode="cover" />
          <Text style={styles.cardLabel}>{card.key}</Text>
          <View style={styles.viewBtn}>
            <Text style={styles.viewBtnText}>View Sevas</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  grid: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 176,
    paddingHorizontal: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 14,
    gap: 14,
  },
  card: {
    flex: 1,
    maxWidth: 180,
    aspectRatio: 0.87,
  },
  cardBorder: {
    flex: 1,
    borderRadius: 16,
    padding: 3,
    backgroundColor: Colors.goldLight,
    borderWidth: 0,
  },
  cardInner: {
    flex: 1,
    backgroundColor: Colors.parchment,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primaryGold + '59',
    padding: 6,
    overflow: 'hidden',
  },
  cardImage: {
    flex: 4,
    width: '100%',
    borderRadius: 8,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primaryGold,
    textAlign: 'center',
    marginTop: 6,
  },
  viewBtn: {
    alignSelf: 'center',
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.goldDark,
  },
  viewBtnText: {
    fontSize: 9,
    fontWeight: '600',
    color: Colors.textDark,
  },
});
