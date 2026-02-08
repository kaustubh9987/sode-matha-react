import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../constants/colors';

// Replace with your header image: assets/sri_bhootaraja_header.png
const sriBhootarajaHeader = require('../../assets/sri_bhootaraja_header.png');
// Replace with your background image: assets/sri_bhootaraja_bg.png
const sriBhootarajaBg = require('../../assets/sri_bhootaraja_bg.png');

const HEADER_HEIGHT = 320;

const INTRO_TEXT =
  'Sri Bhootarajaru is the guardian deity and Kshetrapalaka of Sode Vadiraja Matha. In his fierce and protective form, he safeguards the Matha and its devotees with unwavering loyalty. He holds a central place in the tradition of Sode Matha as its divine protector.';

const EXTRA_TEXT =
  'As Senadhipati (Chief Commander), Sri Bhootarajaru is revered as the one who ensures the sanctity and security of the sacred precincts. Devotees seek his blessings for protection and courage. His presence embodies the eternal bond between the divine and the Matha, and his worship is an integral part of the devotional life at Sode.';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function SriBhootarajaruScreen() {
  const navigation = useNavigation();
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((e) => !e);
  };

  return (
    <View style={styles.container}>
      <View style={styles.appHeader}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.appHeaderTitle}>Sri Bhootarajaru</Text>
      </View>

      {/* Header image – no bg behind it */}
      <View style={styles.headerWrap}>
        <Image
          source={sriBhootarajaHeader}
          style={styles.headerImage}
          resizeMode="cover"
        />
      </View>

      {/* Bg image starts here – fills body area edge-to-edge */}
      <ImageBackground
        source={sriBhootarajaBg}
        style={styles.bodyBg}
        resizeMode="cover"
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Section 1 – Title & Subtitle */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>Sri Bhootarajaru</Text>
            <Text style={styles.subtitle}>
              Kshetrapalaka and Guardian Deity of Sode Matha
            </Text>
          </View>

          {/* Section 2 & 3 – Content box (transparent) */}
          <View style={styles.contentContainer}>
            <Text style={styles.introText}>{INTRO_TEXT}</Text>
            {expanded && (
              <Text style={styles.fullText}>{EXTRA_TEXT}</Text>
            )}
            <Pressable style={styles.readMoreBtn} onPress={toggleExpand}>
              <Text style={styles.readMoreText}>
                {expanded ? 'Read Less' : 'Read More'}
              </Text>
              <Text style={styles.readMoreArrow}>{expanded ? ' ∧' : ' >'}</Text>
            </Pressable>
          </View>
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.parchment,
  },
  appHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    backgroundColor: Colors.ivory,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.parchmentDark,
  },
  backBtn: { padding: 12 },
  backText: {
    fontSize: 24,
    color: Colors.frameAccent,
    fontWeight: '600',
  },
  appHeaderTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textDark,
    flex: 1,
  },
  bodyBg: {
    flex: 1,
    backgroundColor: Colors.parchment,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 40, flexGrow: 1 },
  headerWrap: {
    width: '100%',
    height: HEADER_HEIGHT,
    overflow: 'hidden',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  titleSection: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textDark,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 23,
    paddingHorizontal: 16,
  },
  contentContainer: {
    marginHorizontal: 20,
    paddingVertical: 28,
    paddingHorizontal: 26,
    paddingLeft: 28,
    borderRadius: 24,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primaryGold,
    borderLeftWidth: 5,
    borderLeftColor: Colors.goldDark,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: Colors.goldDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: { elevation: 4 },
    }),
  },
  introText: {
    fontSize: 17,
    color: Colors.textDark,
    lineHeight: 28,
    textAlign: 'left',
  },
  fullText: {
    fontSize: 17,
    color: Colors.textDark,
    lineHeight: 28,
    textAlign: 'left',
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.parchmentDark + 'CC',
  },
  readMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignSelf: 'center',
    borderRadius: 28,
    borderWidth: 2,
    borderColor: Colors.primaryGold,
    backgroundColor: Colors.primaryGold + '28',
    ...Platform.select({
      ios: {
        shadowColor: Colors.goldDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: { elevation: 3 },
    }),
  },
  readMoreText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.goldDark,
    letterSpacing: 0.5,
  },
  readMoreArrow: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.goldDark,
    marginLeft: 6,
    letterSpacing: 0.3,
  },
  bottomSpacer: { height: 24 },
});
