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
import { INSTITUTIONS, INSTITUTION_IMAGES } from '../constants/educationInstitutions';

const educationHero = require('../../assets/education_hero.png');
const screenBg = require('../../assets/education_content_bg.png');
const contentBg = require('../../assets/education_content_bg.png');

const ABOUT_INTRO =
  'Founded in 2010 by H. H. Shri Vishwavallabha Theertha Swamiji, this esteemed institution offers high quality education and modern facilities in Bantakal Udupi.';

const ABOUT_FULL =
  'Founded in 2010 by H. H. Shri Vishwavallabha Theertha Swamiji, this esteemed institution offers high quality education and modern facilities in Bantakal Udupi.\n\n' +
  'The Sode Matha has long upheld the Guru–Shishya parampara through knowledge and service. Our education institutions blend traditional values with modern pedagogy, nurturing students in both spiritual and academic growth.\n\n' +
  'From the gurukula at Sode to higher education at Bantakal, each institution is dedicated to excellence and character building in the lineage of Sri Madhwacharya and Sri Vadiraja.';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function EducationInstitutionsScreen() {
  const navigation = useNavigation();
  const [aboutExpanded, setAboutExpanded] = useState(false);

  const toggleAbout = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setAboutExpanded((e) => !e);
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={screenBg} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>Education</Text>
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ImageBackground source={contentBg} style={styles.contentBgWrap} resizeMode="cover">
          <View style={styles.contentInner}>
            {/* Hero: sits on the same texture bg, rounded bottom merges into content */}
            <View style={styles.heroWrap}>
              <Image
                source={educationHero}
                style={styles.heroImage}
                resizeMode="cover"
              />
              <View style={styles.heroOverlay} />
              <View style={styles.heroFadeWrap}>
                <View style={styles.heroFade} />
                <View style={styles.heroFadeShine} />
                <View style={styles.heroFadeLine} />
              </View>
              <View style={styles.heroTextOverlay}>
                <Text style={styles.heroTitle}>Sodematha</Text>
                <Text style={styles.heroSubtitle}>Our Education Institutions</Text>
              </View>
            </View>

            {/* Institution cards */}
        <View style={[styles.section, styles.sectionCards]}>
          {INSTITUTIONS.map((item, index) => (
            <View key={index} style={styles.card}>
              <View style={styles.cardImageWrap}>
                <Image
                  source={INSTITUTION_IMAGES[index]}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
                {item.location ? (
                  <Text style={styles.cardLocation}>📍 {item.location}</Text>
                ) : null}
                <Pressable
                  style={styles.cardReadMoreBtn}
                  onPress={() =>
                    (navigation as any).navigate('InstitutionDetail', {
                      name: item.name,
                      location: item.location,
                      imageIndex: index,
                    })
                  }
                >
                  <Text style={styles.cardReadMoreText}>Read more</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        {/* Expandable About */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLine} />
            <Text style={styles.sectionLabel}>About Education</Text>
            <View style={styles.sectionHeaderLine} />
          </View>
          <View style={styles.aboutCard}>
            <Text style={styles.aboutIntro} numberOfLines={aboutExpanded ? undefined : 4}>
              {aboutExpanded ? ABOUT_FULL : ABOUT_INTRO}
            </Text>
            <Pressable style={styles.readMoreBtn} onPress={toggleAbout}>
              <Text style={styles.readMoreText}>
                {aboutExpanded ? 'Read Less' : 'Read More'}
              </Text>
            </Pressable>
          </View>
        </View>

            <View style={styles.bottomSpacer} />
          </View>
        </ImageBackground>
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
  scrollContent: { paddingBottom: 8, flexGrow: 1 },
  contentBgWrap: { flexGrow: 1 },
  contentInner: { flexGrow: 1 },
  heroWrap: {
    width: '100%',
    height: 320,
    position: 'relative',
    overflow: 'hidden',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(59, 47, 27, 0.1)',
  },
  heroFadeWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 56,
  },
  heroFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    backgroundColor: Colors.frameAccent,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    shadowColor: Colors.darkOxidizedGold,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 8,
  },
  heroFadeShine: {
    position: 'absolute',
    left: 12,
    right: 12,
    top: 4,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  heroFadeLine: {
    position: 'absolute',
    left: 32,
    right: 32,
    top: 10,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  heroTextOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 26,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 2,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  heroSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 1.2,
    marginTop: 4,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionCards: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  sectionHeaderLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.cardBorder,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.frameAccent,
    letterSpacing: 1,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.ivory,
    borderRadius: 18,
    marginBottom: 16,
    minHeight: 88,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.parchmentDark,
    shadowColor: Colors.darkOxidizedGold,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  cardImageWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginLeft: 18,
    overflow: 'hidden',
    backgroundColor: Colors.parchmentDark,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardBody: {
    flex: 1,
    paddingVertical: 18,
    paddingHorizontal: 18,
    paddingLeft: 16,
  },
  cardName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textDark,
    lineHeight: 22,
  },
  cardLocation: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 5,
    letterSpacing: 0.3,
  },
  cardReadMoreBtn: {
    marginTop: 12,
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: Colors.frameAccent,
    borderRadius: 10,
  },
  cardReadMoreText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.ivory,
  },
  aboutCard: {
    backgroundColor: Colors.ivory,
    borderRadius: 16,
    padding: 22,
    borderWidth: 1,
    borderColor: Colors.parchmentDark,
    shadowColor: Colors.darkOxidizedGold,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: Colors.frameAccent,
  },
  aboutIntro: {
    fontSize: 15,
    color: Colors.textDark,
    lineHeight: 24,
  },
  readMoreBtn: {
    marginTop: 18,
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: Colors.frameAccent,
    borderRadius: 12,
  },
  readMoreText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.ivory,
  },
  bottomSpacer: { height: 0 },
});
