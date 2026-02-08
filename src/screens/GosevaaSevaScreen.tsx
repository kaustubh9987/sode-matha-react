import React, { useState } from 'react';
import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../constants/colors';

const imgGosevaaHeader = require('../../assets/img_gosevaa.png');
const imgGosevaaFeature = require('../../assets/img_gosevaa_swami.png');
const screenBackground = require('../../assets/home_background.png');

export default function GosevaaSevaScreen() {
  const navigation = useNavigation();
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentLabel, setPaymentLabel] = useState('Select mode of payment');
  return (
    <View style={styles.container}>
      <ImageBackground source={screenBackground} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>Gosevaa</Text>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Curved style header image */}
        <View style={styles.heroWrap}>
          <ImageBackground
            source={imgGosevaaHeader}
            style={styles.heroBg}
            resizeMode="cover"
            imageStyle={styles.heroBgImage}
          >
            <View style={styles.heroOverlay} />
            <View style={styles.heroTextWrap}>
              <Text style={styles.heroTitle}>Gosevaa</Text>
              <Text style={styles.heroSubtitle}>Sode Matha</Text>
            </View>
          </ImageBackground>
        </View>

        {/* Feature image card */}
        <View style={styles.featureCard}>
          <Image source={imgGosevaaFeature} style={styles.featureImg} resizeMode="cover" />
        </View>

        {/* Main parchment content */}
        <View style={styles.contentCard}>
          <View style={styles.contentTopAccent} />
          <Text style={styles.contentTitle}>Golden Opportunity for Divine Gosevaa</Text>
          <Text style={styles.contentBody}>
            In our sacred tradition, the Cow is revered as a symbol of purity and divine grace. Inspired by Lord
            Krishna&apos;s love for Cows, Gosevaa has long been an act of devotion and duty.{'\n\n'}
            Continuing this noble path, the Swamijis of the Ashta Mathas, following Sri Madhvacharya&apos;s lineage,
            have embraced Gosevaa as part of daily worship. At Hoovinakere, the holy birthplace of Sri Vadiraja
            Gurusaarvabhoumaru – Sri Vishwothama Thirtha Swamiji founded the Go-Samrakshana centre, now nurtured by Sri
            Vishwavallabha Thirtha Swamiji, caring for over 450 cows with deep devotion.{'\n\n'}
            This divine mission thrives through faith and support from devotees. Let us join hands in this sacred
            service and seek the blessings of Sri Gopala Krishna and Sri Vadiraja Swamigalu through our humble
            offerings.
          </Text>
        </View>

        {/* Highlight card */}
        <View style={styles.highlightCard}>
          <View style={styles.highlightAccent} />
          <Text style={styles.highlightText}>
            Serving over 450 cows with devotion and care
          </Text>
        </View>

        {/* Donate card with form */}
        <View style={styles.donateCard}>
          <View style={styles.donateHeader}>
            <Text style={styles.donateHeaderText}>DONATE FOR GOSEVAA</Text>
          </View>
          <View style={styles.donateBody}>
            <Text style={styles.requiredLabel}>* Required field</Text>

            <Text style={styles.fieldLabel}>Mobile No. *</Text>
            <View style={styles.fieldRow}>
              <View style={styles.smallBox}>
                <Text style={styles.smallBoxText}>+91</Text>
              </View>
              <View style={styles.rowSpacer} />
              <TextInput
                style={styles.parchmentInput}
                placeholder="Enter mobile number"
                placeholderTextColor={Colors.textDark + '88'}
                keyboardType="phone-pad"
              />
            </View>

            <Text style={styles.fieldLabel}>Name *</Text>
            <TextInput
              style={styles.parchmentInput}
              placeholder="Enter name"
              placeholderTextColor={Colors.textDark + '88'}
            />

            <Text style={styles.fieldLabel}>Amount *</Text>
            <View style={styles.fieldRow}>
              <View style={styles.smallBox}>
                <Text style={styles.smallBoxText}>INR</Text>
              </View>
              <View style={styles.rowSpacer} />
              <TextInput
                style={styles.parchmentInput}
                placeholder="Enter amount"
                placeholderTextColor={Colors.textDark + '88'}
                keyboardType="numeric"
              />
            </View>

            <Text style={styles.fieldLabel}>Mode of Payment *</Text>
            <Pressable
              style={styles.dropdownRow}
              onPress={() => setPaymentOpen((open) => !open)}
            >
              <Text style={styles.dropdownText}>{paymentLabel}</Text>
              <Text style={styles.dropdownIcon}>{paymentOpen ? '⌃' : '⌄'}</Text>
            </Pressable>
            {paymentOpen && (
              <View style={styles.dropdownMenu}>
                {['UPI', 'Net Banking', 'Card'].map((opt) => (
                  <Pressable
                    key={opt}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setPaymentLabel(opt);
                      setPaymentOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Pressable style={styles.donatePrimaryBtn}>
              <Text style={styles.donatePrimaryBtnText}>DONATE FOR GOSEVAA</Text>
            </Pressable>
          </View>
        </View>

        <View style={{ height: 28 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ivoryBackground },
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
  scrollContent: { paddingHorizontal: 16, paddingBottom: 24 },

  heroWrap: {
    marginTop: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  heroBg: {
    height: 210,
    justifyContent: 'flex-end',
  },
  heroBgImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  heroTextWrap: {
    paddingBottom: 36,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
  },
  heroSubtitle: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.softGold,
  },

  featureCard: {
    marginTop: 0,
    alignSelf: 'center',
    width: '92%',
    borderRadius: 22,
    borderWidth: 2,
    borderColor: Colors.primaryGold,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  featureImg: {
    width: '100%',
    height: 200,
  },

  contentCard: {
    marginTop: 18,
    borderRadius: 22,
    borderWidth: 1.4,
    borderColor: Colors.primaryGold + 'A8',
    overflow: 'hidden',
    backgroundColor: Colors.parchment,
  },
  contentTopAccent: {
    alignSelf: 'center',
    marginTop: 16,
    marginBottom: 10,
    height: 3,
    width: 64,
    borderRadius: 999,
    backgroundColor: Colors.goldLight,
  },
  contentTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textDark,
    textAlign: 'center',
    paddingHorizontal: 18,
  },
  contentBody: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 20,
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textDark,
  },

  highlightCard: {
    marginTop: 14,
    borderRadius: 18,
    borderWidth: 1.4,
    borderColor: Colors.primaryGold + 'A8',
    backgroundColor: Colors.parchment,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  highlightAccent: {
    position: 'absolute',
    top: 6,
    width: 50,
    height: 3,
    borderRadius: 999,
    backgroundColor: Colors.goldLight,
  },
  highlightText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textDark,
    textAlign: 'center',
  },

  donateCard: {
    marginTop: 18,
    borderRadius: 22,
    borderWidth: 1.4,
    borderColor: Colors.primaryGold + 'A8',
    overflow: 'hidden',
    backgroundColor: Colors.parchment,
  },
  donateHeader: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: Colors.softGold,
    alignItems: 'center',
  },
  donateHeaderText: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textDark,
  },
  donateBody: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  requiredLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F07C2E',
    marginBottom: 10,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textDark,
    marginTop: 6,
    marginBottom: 6,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  smallBox: {
    width: 72,
    height: 46,
    borderRadius: 14,
    borderWidth: 1.1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.ivory,
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallBoxText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textDark,
  },
  rowSpacer: {
    width: 10,
  },
  parchmentInput: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    borderWidth: 1.1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.ivory,
    paddingHorizontal: 14,
    fontSize: 13.5,
    color: Colors.textDark,
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 46,
    borderRadius: 14,
    borderWidth: 1.1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.ivory,
    paddingHorizontal: 14,
    marginBottom: 6,
  },
  dropdownText: {
    fontSize: 13.5,
    color: Colors.textDark + '99',
  },
  dropdownIcon: {
    fontSize: 16,
    color: Colors.textDark,
  },
  paymentHelpText: {
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 14,
  },
  dropdownMenu: {
    marginTop: 4,
    marginBottom: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.ivory,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.cardBorder,
  },
  dropdownItemText: {
    fontSize: 13.5,
    color: Colors.textDark,
  },
  donatePrimaryBtn: {
    marginTop: 4,
    height: 50,
    borderRadius: 24,
    backgroundColor: Colors.primaryGold,
    justifyContent: 'center',
    alignItems: 'center',
  },
  donatePrimaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
});
