import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';
import PeetadhipathiPanel from '../components/PeetadhipathiPanel';

const homeBg = require('../../assets/home_background.png');
const liveHero = require('../../assets/temple_hero.png');

const QUICK_ACTIONS = [
  { icon: '🕯️', key: 'book_seva' },
  { icon: '💛', key: 'donate' },
  { icon: '▶️', key: 'media' },
  { icon: '🎓', key: 'institutions' },
  { icon: '📅', key: 'panchanga' },
  { icon: '📞', key: 'contact' },
];

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_SPACING = 16;
const LIVE_CARD_WIDTH = SCREEN_WIDTH - CARD_SPACING * 2;
const EDU_CARD_WIDTH = 280;
const VIDEO_CARD_WIDTH = 280;
const SEVA_CARD_WIDTH = 280;
const DONATE_CARD_WIDTH = 170;
const LIVE_COUNT = 11;
const EDU_COUNT = 8;
const VIDEO_COUNT = 5;
const SEVA_COUNT = 3;
const DONATE_COUNT = 4;

const QUICK_ACTION_KEYS = {
  book_seva: 'book_seva',
  donate: 'donate',
  media: 'media',
  institutions: 'institutions',
  panchanga: 'panchanga',
  contact: 'contact',
} as const;

export default function HomeScreen() {
  const { translate } = useLanguage();
  const [heroIndex, setHeroIndex] = useState(0);
  const [eduIndex, setEduIndex] = useState(0);
  const [videoIndex, setVideoIndex] = useState(0);
  const [sevaIndex, setSevaIndex] = useState(0);
  const [donateIndex, setDonateIndex] = useState(0);

  const liveRef = useRef<ScrollView | null>(null);
  const eduRef = useRef<ScrollView | null>(null);
  const videoRef = useRef<ScrollView | null>(null);
  const sevaRef = useRef<ScrollView | null>(null);
  const donateRef = useRef<ScrollView | null>(null);

  // Autoplay for live carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => {
        const next = (prev + 1) % LIVE_COUNT;
        liveRef.current?.scrollTo({
          x: next * (LIVE_CARD_WIDTH + CARD_SPACING),
          animated: true,
        });
        return next;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Autoplay for horizontal lists (education, videos, seva, donate)
  useEffect(() => {
    const timer = setInterval(() => {
      setEduIndex((prev) => {
        const next = (prev + 1) % EDU_COUNT;
        eduRef.current?.scrollTo({
          x: next * (EDU_CARD_WIDTH + CARD_SPACING),
          animated: true,
        });
        return next;
      });
      setVideoIndex((prev) => {
        const next = (prev + 1) % VIDEO_COUNT;
        videoRef.current?.scrollTo({
          x: next * (VIDEO_CARD_WIDTH + CARD_SPACING),
          animated: true,
        });
        return next;
      });
      setSevaIndex((prev) => {
        const next = (prev + 1) % SEVA_COUNT;
        sevaRef.current?.scrollTo({
          x: next * (SEVA_CARD_WIDTH + CARD_SPACING),
          animated: true,
        });
        return next;
      });
      setDonateIndex((prev) => {
        const next = (prev + 1) % DONATE_COUNT;
        donateRef.current?.scrollTo({
          x: next * (DONATE_CARD_WIDTH + CARD_SPACING),
          animated: true,
        });
        return next;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.container}>
      <ImageBackground source={homeBg} style={StyleSheet.absoluteFill} resizeMode="cover">
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <PeetadhipathiPanel />

          {/* Live / Watch section */}
          <View style={styles.liveSection}>
            <ScrollView
              ref={liveRef}
              horizontal
              pagingEnabled
              snapToInterval={LIVE_CARD_WIDTH + CARD_SPACING}
              decelerationRate="fast"
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.liveScrollContent}
              onScroll={(e) => {
                const { contentOffset, layoutMeasurement } = e.nativeEvent;
                const index = Math.round(
                  contentOffset.x / (LIVE_CARD_WIDTH + CARD_SPACING)
                );
                if (index !== heroIndex) setHeroIndex(index);
              }}
              scrollEventThrottle={16}
            >
              {Array.from({ length: 11 }).map((_, i) => (
                <View key={i} style={styles.liveCard}>
                  <Image source={liveHero} style={styles.liveImage} resizeMode="cover" />
                  <View style={styles.liveTextWrap}>
                    <Text style={styles.liveTitle}>{translate('grand_rathotsava_watch_live')}</Text>
                    <Text style={styles.liveSubtitle}>{translate('experience_divine_spirit')}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
            <View style={styles.liveDots}>
              {Array.from({ length: 11 }).map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.liveDot,
                    heroIndex === i && styles.liveDotActive,
                  ]}
                />
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.desc}>{translate('sode_matha_description')}</Text>
          </View>
          <Text style={styles.sectionTitle}>{translate('quick_action_grid')}</Text>
          <View style={styles.grid}>
            {QUICK_ACTIONS.map((a) => (
              <View key={a.key} style={styles.gridCard}>
                <View style={styles.gridIconWrap}>
                  <Text style={styles.gridIcon}>{a.icon}</Text>
                </View>
                <Text style={styles.gridLabel}>{translate(a.key)}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.sectionTitle}>{translate('our_education_institutions')}</Text>
          <ScrollView
            ref={eduRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.hScroll}
            snapToInterval={EDU_CARD_WIDTH + CARD_SPACING}
            decelerationRate="fast"
            contentContainerStyle={styles.hScrollContent}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <View key={i} style={styles.eduCard}>
                <View style={styles.eduImage} />
                <Text style={styles.eduTitle} numberOfLines={3}>
                  {translate(`education_${i}_title`)}
                </Text>
                <Text style={styles.eduSub} numberOfLines={3}>
                  {translate(`education_${i}_subtitle`)}
                </Text>
              </View>
            ))}
          </ScrollView>
          <Text style={styles.sectionTitle}>{translate('latest_videos')}</Text>
          <ScrollView
            ref={videoRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.hScroll}
            snapToInterval={VIDEO_CARD_WIDTH + CARD_SPACING}
            decelerationRate="fast"
            contentContainerStyle={styles.hScrollContent}
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <View key={i} style={styles.videoCard}>
                <View style={styles.videoPlaceholder}>
                  <Text style={styles.playIcon}>▶</Text>
                </View>
                <Text style={styles.videoLabel}>{translate('video_n').replace('%1', String(i))}</Text>
              </View>
            ))}
          </ScrollView>
          <Text style={styles.sectionTitle}>{translate('latest_events')}</Text>
          <View style={styles.eventCard}>
            <View style={styles.eventDate}>
              <Text style={styles.eventMonth}>{translate('event_1_month')}</Text>
              <Text style={styles.eventDay}>{translate('event_1_day')}</Text>
            </View>
            <View style={styles.eventBody}>
              <Text style={styles.eventTitle}>{translate('event_1_title')}</Text>
              <Text style={styles.eventDesc}>{translate('event_1_desc')}</Text>
            </View>
          </View>
          <View style={styles.eventCard}>
            <View style={styles.eventDate}>
              <Text style={styles.eventMonth}>{translate('event_2_month')}</Text>
              <Text style={styles.eventDay}>{translate('event_2_day')}</Text>
            </View>
            <View style={styles.eventBody}>
              <Text style={styles.eventTitle}>{translate('event_2_title')}</Text>
              <Text style={styles.eventDesc}>{translate('event_2_desc')}</Text>
            </View>
          </View>
          <Text style={styles.sectionTitle}>{translate('special_seva')}</Text>
          <ScrollView
            ref={sevaRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.hScroll}
            snapToInterval={SEVA_CARD_WIDTH + CARD_SPACING}
            decelerationRate="fast"
            contentContainerStyle={styles.hScrollContent}
          >
            {[1, 2, 3].map((i) => (
              <View key={i} style={styles.sevaCard}>
                <View style={styles.sevaImage} />
                <View style={styles.sevaBody}>
                  <Text style={styles.sevaTitle} numberOfLines={2}>
                    {translate(`seva_${i}_title`)}
                  </Text>
                  <Text style={styles.sevaPrice}>{translate(`seva_${i}_price`)}</Text>
                  <Pressable style={styles.bookBtn}>
                    <Text style={styles.bookBtnText}>{translate('book_now')}</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </ScrollView>
          <Text style={styles.sectionTitle}>{translate('e_kanike')}</Text>
          <ScrollView
            ref={donateRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.hScroll}
            snapToInterval={DONATE_CARD_WIDTH + CARD_SPACING}
            decelerationRate="fast"
            contentContainerStyle={styles.hScrollContent}
          >
            {['renovation', 'annadana', 'goshala', 'vidyadana'].map((key) => (
              <View key={key} style={styles.donateCard}>
                <View style={styles.donateImage} />
                <Text style={styles.donateLabel} numberOfLines={2}>
                  {translate(key)}
                </Text>
                <Pressable style={styles.donateBtn}>
                  <Text style={styles.donateBtnText}>{translate('donate_now')}</Text>
                </Pressable>
              </View>
            ))}
          </ScrollView>
          <Text style={styles.sectionTitle}>{translate('gallery')}</Text>
          <View style={styles.galleryGrid}>
            {['photos', 'videos', 'audio', 'pdfs'].map((key) => (
              <View key={key} style={styles.galleryCard}>
                <Text style={styles.gridIcon}>
                  {key === 'photos' ? '🖼️' : key === 'videos' ? '▶️' : key === 'audio' ? '🎧' : '📄'}
                </Text>
                <Text style={styles.galleryLabel}>{translate(key)}</Text>
              </View>
            ))}
          </View>
          <View style={{ height: 32 }} />
        </ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingTop: 0, paddingBottom: 24 },
  section: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 20,
    backgroundColor: Colors.ivory,
    borderRadius: 16,
  },
  desc: {
    fontSize: 14,
    color: Colors.textDark,
    lineHeight: 24,
    textAlign: 'justify',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.textDark,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  gridCard: {
    width: '30%',
    backgroundColor: Colors.ivory,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 18,
  },
  gridIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: Colors.primaryGold + '80',
    backgroundColor: Colors.softGold + '40',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridIcon: { fontSize: 26, color: Colors.primaryGold },
  gridLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textDark,
    marginTop: 8,
    textAlign: 'center',
  },
  hScroll: { marginBottom: 8 },
  hScrollContent: {
    paddingHorizontal: CARD_SPACING,
    paddingRight: CARD_SPACING,
  },
  eduCard: {
    width: EDU_CARD_WIDTH,
    marginRight: CARD_SPACING,
    backgroundColor: Colors.ivory,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.primaryGold + '4D',
    overflow: 'hidden',
  },
  eduImage: {
    height: 110,
    backgroundColor: Colors.primaryGold + '1A',
  },
  eduTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textDark,
    padding: 12,
    paddingBottom: 4,
  },
  eduSub: {
    fontSize: 11,
    color: Colors.textMuted,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  videoCard: {
    width: VIDEO_CARD_WIDTH,
    marginRight: CARD_SPACING,
    backgroundColor: Colors.ivory,
    borderRadius: 16,
    overflow: 'hidden',
  },
  videoPlaceholder: {
    height: 140,
    backgroundColor: Colors.primaryGold + '1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: { fontSize: 48, color: Colors.primaryGold },
  videoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textDark,
    padding: 12,
  },
  eventCard: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: Colors.ivory,
    borderRadius: 16,
    overflow: 'hidden',
  },
  eventDate: {
    width: 80,
    backgroundColor: Colors.maroonAccent,
    paddingVertical: 16,
    alignItems: 'center',
  },
  eventMonth: { fontSize: 12, fontWeight: '600', color: '#fff' },
  eventDay: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  eventBody: { flex: 1, padding: 16 },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textDark,
  },
  eventDesc: { fontSize: 13, color: Colors.textMuted, marginTop: 4 },
  sevaCard: {
    width: SEVA_CARD_WIDTH,
    marginRight: CARD_SPACING,
    backgroundColor: Colors.ivory,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.primaryGold + '2E',
  },
  sevaImage: {
    height: 120,
    backgroundColor: Colors.primaryGold + '1A',
  },
  sevaBody: { padding: 14 },
  sevaTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textDark,
  },
  sevaPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primaryGold,
    marginTop: 4,
  },
  bookBtn: {
    marginTop: 12,
    height: 42,
    backgroundColor: Colors.primaryGold,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
  },
  donateCard: {
    width: DONATE_CARD_WIDTH,
    marginRight: CARD_SPACING,
    backgroundColor: Colors.ivory,
    borderRadius: 16,
    padding: 14,
  },
  donateImage: {
    height: 64,
    backgroundColor: Colors.primaryGold + '14',
    borderRadius: 12,
    marginBottom: 8,
  },
  donateLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textDark,
    textAlign: 'center',
  },
  donateBtn: {
    marginTop: 10,
    height: 36,
    backgroundColor: Colors.primaryGold,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  donateBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 16,
  },
  galleryCard: {
    width: '47%',
    backgroundColor: Colors.ivory,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  galleryLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textDark,
    marginTop: 8,
  },
  liveSection: {
    marginTop: 32,
    marginBottom: 4,
  },
  liveScrollContent: {
    paddingHorizontal: CARD_SPACING,
  },
  liveCard: {
    width: LIVE_CARD_WIDTH,
    marginRight: CARD_SPACING,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: Colors.ivory,
  },
  liveImage: {
    width: '100%',
    height: 170,
  },
  liveTextWrap: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  liveTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  liveSubtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 2,
  },
  liveDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.softGold,
    marginHorizontal: 4,
  },
  liveDotActive: {
    width: 18,
    borderRadius: 4,
    backgroundColor: Colors.primaryGold,
  },
});
