import React from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors } from '../constants/colors';

const screenBg = require('../../assets/parampara_bg.png');
const swamijiPlaceholder = require('../../assets/logosode.png');

type ParamparaDetailParams = {
  id: string;
  name: string;
  years?: string;
  imageIndex: number;
};

const PLACEHOLDER_BIO =
  'The life and teachings of this revered Acharya are part of the sacred Guru–Shishya parampara of Sri Sode Vadiraja Mata, rooted in the Dvaita tradition of Jagadguru Sriman Madhwacharya. Detailed biography will be available in a future update.';

export default function ParamparaDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ params: ParamparaDetailParams }, 'params'>>();
  const params = route.params as ParamparaDetailParams;
  const { name, years } = params ?? { name: '', years: undefined };

  return (
    <View style={styles.container}>
      <ImageBackground source={screenBg} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title} numberOfLines={1}>Parampara</Text>
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageWrap}>
          <Image source={swamijiPlaceholder} style={styles.detailImage} resizeMode="cover" />
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.swamijiName}>{name}</Text>
          {years ? <Text style={styles.swamijiYears}>{years}</Text> : null}
          <View style={styles.bioSection}>
            <Text style={styles.bioLabel}>Biography</Text>
            <Text style={styles.bioText}>{PLACEHOLDER_BIO}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ivoryBackground,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    backgroundColor: Colors.ivory,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.parchmentDark,
  },
  backBtn: { padding: 12 },
  backText: { fontSize: 24, color: Colors.frameAccent, fontWeight: '600' },
  title: { fontSize: 18, fontWeight: '600', color: Colors.textDark, flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  imageWrap: {
    width: '100%',
    aspectRatio: 1,
    maxHeight: 320,
    alignSelf: 'center',
    marginTop: 16,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: Colors.parchmentDark,
  },
  detailImage: {
    width: '100%',
    height: '100%',
  },
  infoCard: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: 'rgba(252, 250, 245, 0.92)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.parchmentDark,
    shadowColor: Colors.darkOxidizedGold,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  swamijiName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textDark,
    lineHeight: 26,
  },
  swamijiYears: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 6,
  },
  bioSection: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.parchmentDark,
  },
  bioLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.frameAccent,
    marginBottom: 10,
  },
  bioText: {
    fontSize: 15,
    color: Colors.textDark,
    lineHeight: 24,
  },
});
