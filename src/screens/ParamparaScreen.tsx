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
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../constants/colors';
import { PARAMPARA_LIST, ParamparaEntry } from '../constants/parampara';

// Single image for header + background. Save your image as assets/parampara_full.png
const paramparaFullImage = require('../../assets/parampara_full.png');
const swamijiPlaceholder = require('../../assets/logosode.png');

const HEADER_IMAGE_HEIGHT = 300;

function ParamparaCard({
  item,
  index,
  onLearnMore,
}: {
  item: ParamparaEntry;
  index: number;
  onLearnMore: () => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardImageWrap}>
        <Image source={swamijiPlaceholder} style={styles.cardImage} resizeMode="cover" />
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
        {item.years ? <Text style={styles.cardYears}>{item.years}</Text> : null}
        <Pressable style={styles.learnMoreBtn} onPress={onLearnMore}>
          <Text style={styles.learnMoreText}>Learn More</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function ParamparaScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <ImageBackground source={paramparaFullImage} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>Parampara</Text>
      </View>
      {/* Fixed: header image area + Sode Matha / Parampara */}
      <View style={styles.fixedTop}>
        <View style={styles.titleSection}>
          <Text style={styles.pageTitle}>Sode Matha</Text>
          <Text style={styles.pageSubtitle}>Parampara</Text>
        </View>
      </View>

      {/* Scrollable: Parampara list only */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.listSection}>
          {PARAMPARA_LIST.map((item, index) => (
            <ParamparaCard
              key={item.id}
              item={item}
              index={index}
              onLearnMore={() =>
                (navigation as any).navigate('ParamparaDetail', {
                  ...item,
                  imageIndex: index,
                })
              }
            />
          ))}
        </View>
        <View style={styles.bottomSpacer} />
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
  fixedTop: {
    paddingTop: HEADER_IMAGE_HEIGHT,
    paddingBottom: 4,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 24, flexGrow: 1 },
  titleSection: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    alignItems: 'center',
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textDark,
    letterSpacing: 1.5,
    textShadowColor: 'rgba(0,0,0,0.06)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  pageSubtitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.frameAccent,
    letterSpacing: 1.2,
    marginTop: 4,
  },
  listSection: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(252, 250, 245, 0.85)',
    borderRadius: 16,
    marginBottom: 14,
    minHeight: 88,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(226, 209, 174, 0.6)',
    shadowColor: Colors.darkOxidizedGold,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardImageWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginLeft: 16,
    overflow: 'hidden',
    backgroundColor: Colors.parchmentDark,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardBody: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    paddingLeft: 14,
  },
  cardName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textDark,
    lineHeight: 20,
  },
  cardYears: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  learnMoreBtn: {
    marginTop: 10,
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 18,
    backgroundColor: 'rgba(173, 123, 71, 0.9)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  learnMoreText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.ivory,
  },
  bottomSpacer: { height: 16 },
});
