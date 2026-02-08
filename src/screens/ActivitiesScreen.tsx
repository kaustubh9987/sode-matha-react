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
import { ACTIVITIES_SECTIONS, ActivitySection } from '../constants/activitiesContent';

// Header: aarti/temple ritual image (first image you provided)
const activitiesHeader = require('../../assets/activities_header.png');
// Full-page background: parchment texture (second image you provided)
const activitiesBodyBg = require('../../assets/activities_body_bg.png');

const HEADER_IMAGE_HEIGHT = 250;
const SUMMARY_LINES = 2;

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

function ActivitySectionBlock({
  section,
  expanded,
  onToggle,
}: {
  section: ActivitySection;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <View style={styles.sectionBlock}>
      <Text style={styles.sectionHeading}>{section.heading}</Text>
      <Text
        style={styles.sectionText}
        numberOfLines={expanded ? undefined : SUMMARY_LINES}
      >
        {expanded ? section.fullText : section.summary}
      </Text>
      <Pressable
        style={styles.readMoreWrap}
        onPress={() => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          onToggle();
        }}
      >
        <Text style={styles.readMoreText}>
          {expanded ? 'Read Less' : 'Read More'}
        </Text>
      </Pressable>
    </View>
  );
}

export default function ActivitiesScreen() {
  const navigation = useNavigation();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={activitiesBodyBg}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <View style={styles.appHeader}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.appHeaderTitle}>Activities</Text>
      </View>

      {/* Fixed header: aarti/ritual image + title + subtitle + ornamental separator */}
      <View style={styles.headerSection}>
        <View style={styles.heroWrap}>
          <Image
            source={activitiesHeader}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroTextWrap}>
            <Text style={styles.pageTitle}>Activities of Sode Matha</Text>
            <Text style={styles.pageSubtitle}>
              Preserving Dharma, Knowledge, Culture, and Harmony
            </Text>
          </View>
        </View>
        <View style={styles.ornamentalSeparator} />
      </View>

      {/* Body: scrollable content only */}
      <ScrollView
        style={styles.bodyScroll}
        contentContainerStyle={styles.bodyScrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentWrap}>
          {ACTIVITIES_SECTIONS.map((section) => (
            <ActivitySectionBlock
              key={section.id}
              section={section}
              expanded={expandedId === section.id}
              onToggle={() =>
                setExpandedId((id) => (id === section.id ? null : section.id))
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
  headerSection: {
    width: '100%',
  },
  heroWrap: {
    width: '100%',
    height: HEADER_IMAGE_HEIGHT,
    position: 'relative',
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroTextWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.softGold,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    textAlign: 'center',
  },
  pageSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.98)',
    marginTop: 4,
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    textAlign: 'center',
  },
  ornamentalSeparator: {
    height: 3,
    marginHorizontal: 24,
    marginTop: 0,
    marginBottom: 0,
    backgroundColor: Colors.primaryGold,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.goldDark,
  },
  bodyScroll: { flex: 1 },
  bodyScrollContent: { paddingBottom: 32, flexGrow: 1 },
  contentWrap: {
    paddingHorizontal: 20,
    paddingTop: 48,
  },
  sectionBlock: {
    marginBottom: 24,
    paddingVertical: 22,
    paddingHorizontal: 24,
    borderRadius: 24,
    backgroundColor: Colors.ivory,
    borderWidth: 1,
    borderColor: Colors.cardBorder + '99',
    borderLeftWidth: 5,
    borderLeftColor: Colors.primaryGold,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: Colors.darkOxidizedGold,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.14,
        shadowRadius: 12,
      },
      android: { elevation: 6 },
    }),
  },
  sectionHeading: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.textDark,
    marginBottom: 14,
    lineHeight: 26,
    letterSpacing: 0.4,
  },
  sectionText: {
    fontSize: 15,
    color: Colors.textDark,
    lineHeight: 25,
    textAlign: 'left',
  },
  readMoreWrap: {
    marginTop: 16,
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: Colors.primaryGold + '22',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: Colors.primaryGold + '66',
  },
  readMoreText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.goldDark,
  },
  bottomSpacer: { height: 16 },
});
