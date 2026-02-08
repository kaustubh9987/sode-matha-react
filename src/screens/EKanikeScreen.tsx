import React from 'react';
import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';

const bgContact = require('../../assets/bg_contact_us.png');
const logo = require('../../assets/logosode.png');

const RASHI_OPTIONS = [
  'Mesha (Aries)',
  'Vrishabha (Taurus)',
  'Mithuna (Gemini)',
  'Karka (Cancer)',
  'Simha (Leo)',
  'Kanya (Virgo)',
  'Tula (Libra)',
  'Vrischika (Scorpio)',
  'Dhanu (Sagittarius)',
  'Makara (Capricorn)',
  'Kumbha (Aquarius)',
  'Meena (Pisces)',
];

const NAKSHATRA_OPTIONS = [
  'Ashwini',
  'Bharani',
  'Krittika',
  'Rohini',
  'Mrigashira',
  'Ardra',
  'Punarvasu',
  'Pushya',
  'Ashlesha',
  'Magha',
  'Purva Phalguni',
  'Uttara Phalguni',
  'Hasta',
  'Chitra',
  'Swati',
  'Vishakha',
  'Anuradha',
  'Jyeshtha',
  'Mula',
  'Purva Ashadha',
  'Uttara Ashadha',
  'Shravana',
  'Dhanishta',
  'Shatabhisha',
  'Purva Bhadrapada',
  'Uttara Bhadrapada',
  'Revati',
];

const GOTHRA_OPTIONS = ['Bharadwaja', 'Kashyapa', 'Vashishta', 'Vishwamitra', 'Gautama', 'Jamadagni', 'Other'];

const PAYMENT_MODE_OPTIONS = ['UPI', 'Net Banking', 'Credit / Debit Card', 'Wallet'];

export default function EKanikeScreen() {
  const navigation = useNavigation();
  const { translate } = useLanguage();
  const [amount, setAmount] = React.useState('');
  const [kanikeType, setKanikeType] = React.useState<string | null>(null);
  const [kanikeTypeOpen, setKanikeTypeOpen] = React.useState(false);
  const [phone, setPhone] = React.useState('');
  const [devoteeName, setDevoteeName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [selectedRashi, setSelectedRashi] = React.useState<string | null>(null);
  const [selectedNakshatra, setSelectedNakshatra] = React.useState<string | null>(null);
  const [selectedGothra, setSelectedGothra] = React.useState<string | null>(null);
  const [selectedPaymentMode, setSelectedPaymentMode] = React.useState<string | null>(null);
  const [rashiOpen, setRashiOpen] = React.useState(false);
  const [nakshatraOpen, setNakshatraOpen] = React.useState(false);
  const [gothraOpen, setGothraOpen] = React.useState(false);
  const [paymentOpen, setPaymentOpen] = React.useState(false);
  const [prasadamMode, setPrasadamMode] = React.useState<'personal' | 'post'>('personal');
  const [address, setAddress] = React.useState('');
  const [city, setCity] = React.useState('');
  const [state, setState] = React.useState('');
  const [captchaValue] = React.useState('iaasu');
  const [captchaInput, setCaptchaInput] = React.useState('');

  return (
    <View style={styles.container}>
      <ImageBackground source={bgContact} style={StyleSheet.absoluteFill} resizeMode="cover">
        {/* Fixed header similar to Contact Us */}
        <View style={styles.header}>
          <Image source={logo} style={styles.headerLogo} resizeMode="contain" />
          <Text style={styles.headerTitle}>Sodematha</Text>
          <Text style={styles.headerSub}>E-Kanike</Text>
          <View style={styles.headerLine} />
        </View>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Kanike information + devotee details */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>E-Kanike Devotee Details</Text>

            <Text style={styles.label}>Kanike Amount</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Amount"
              placeholderTextColor={Colors.textDark + '8C'}
              keyboardType="number-pad"
              value={amount}
              onChangeText={setAmount}
            />
            <Text style={styles.validationText}>Amount can't be blank</Text>

            <Text style={styles.label}>Kanike Type</Text>
            <Pressable
              style={styles.dropdownRow}
              onPress={() => {
                setKanikeTypeOpen(open => !open);
                setRashiOpen(false);
                setNakshatraOpen(false);
                setGothraOpen(false);
                setPaymentOpen(false);
              }}
            >
              <Text style={styles.dropdownText}>{kanikeType || '-- Select Kanike Type --'}</Text>
              <Text style={styles.chevron}>{kanikeTypeOpen ? '⌃' : '⌄'}</Text>
            </Pressable>
            {kanikeTypeOpen && (
              <View style={styles.dropdownMenu}>
                {['Seva Kanike', 'General Kanike', 'Annadana', 'Other'].map(option => (
                  <Pressable
                    key={option}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setKanikeType(option);
                      setKanikeTypeOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{option}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              placeholderTextColor={Colors.textDark + '8C'}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
            <Text style={styles.validationText}>Phone number can't be blank</Text>

            <Text style={styles.label}>Devotee Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Devotee Name"
              placeholderTextColor={Colors.textDark + '8C'}
              value={devoteeName}
              onChangeText={setDevoteeName}
            />

            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor={Colors.textDark + '8C'}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Personal details - Rashi, Nakshatra, Gothra, Payment Mode */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Personal & Payment Details</Text>

            <Text style={styles.label}>Rashi</Text>
            <Pressable
              style={styles.dropdownRow}
              onPress={() => {
                setRashiOpen(open => !open);
                setNakshatraOpen(false);
                setGothraOpen(false);
                setPaymentOpen(false);
                setKanikeTypeOpen(false);
              }}
            >
              <Text style={styles.dropdownText}>{selectedRashi || '-- Select Rashi --'}</Text>
              <Text style={styles.chevron}>{rashiOpen ? '⌃' : '⌄'}</Text>
            </Pressable>
            {rashiOpen && (
              <View style={styles.dropdownMenu}>
                {RASHI_OPTIONS.map(option => (
                  <Pressable
                    key={option}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedRashi(option);
                      setRashiOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{option}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Text style={styles.label}>Nakshatra</Text>
            <Pressable
              style={styles.dropdownRow}
              onPress={() => {
                setNakshatraOpen(open => !open);
                setRashiOpen(false);
                setGothraOpen(false);
                setPaymentOpen(false);
                setKanikeTypeOpen(false);
              }}
            >
              <Text style={styles.dropdownText}>{selectedNakshatra || '-- Select Nakshatra --'}</Text>
              <Text style={styles.chevron}>{nakshatraOpen ? '⌃' : '⌄'}</Text>
            </Pressable>
            {nakshatraOpen && (
              <View style={styles.dropdownMenu}>
                {NAKSHATRA_OPTIONS.map(option => (
                  <Pressable
                    key={option}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedNakshatra(option);
                      setNakshatraOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{option}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Text style={styles.label}>Gothra</Text>
            <Pressable
              style={styles.dropdownRow}
              onPress={() => {
                setGothraOpen(open => !open);
                setRashiOpen(false);
                setNakshatraOpen(false);
                setPaymentOpen(false);
                setKanikeTypeOpen(false);
              }}
            >
              <Text style={styles.dropdownText}>{selectedGothra || '-- Select Gothra --'}</Text>
              <Text style={styles.chevron}>{gothraOpen ? '⌃' : '⌄'}</Text>
            </Pressable>
            {gothraOpen && (
              <View style={styles.dropdownMenu}>
                {GOTHRA_OPTIONS.map(option => (
                  <Pressable
                    key={option}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedGothra(option);
                      setGothraOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{option}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Text style={styles.label}>Payment Mode</Text>
            <Pressable
              style={styles.dropdownRow}
              onPress={() => {
                setPaymentOpen(open => !open);
                setRashiOpen(false);
                setNakshatraOpen(false);
                setGothraOpen(false);
                setKanikeTypeOpen(false);
              }}
            >
              <Text style={styles.dropdownText}>{selectedPaymentMode || '-- Select Payment Mode --'}</Text>
              <Text style={styles.chevron}>{paymentOpen ? '⌃' : '⌄'}</Text>
            </Pressable>
            {paymentOpen && (
              <View style={styles.dropdownMenu}>
                {PAYMENT_MODE_OPTIONS.map(option => (
                  <Pressable
                    key={option}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedPaymentMode(option);
                      setPaymentOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{option}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          {/* Prasadam + address */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Prasadam & Address Details</Text>

            <Text style={styles.label}>Collect Prasadam *</Text>
            <View style={styles.prasadamRow}>
              <Pressable
                style={[
                  styles.prasadamOption,
                  prasadamMode === 'personal' && styles.prasadamOptionActive,
                ]}
                onPress={() => setPrasadamMode('personal')}
              >
                <Text
                  style={[
                    styles.prasadamOptionText,
                    prasadamMode === 'personal' && styles.prasadamOptionTextActive,
                  ]}
                >
                  By Personal Visit
                </Text>
              </Pressable>
              <Pressable
                style={[styles.prasadamOption, prasadamMode === 'post' && styles.prasadamOptionActive]}
                onPress={() => setPrasadamMode('post')}
              >
                <Text
                  style={[
                    styles.prasadamOptionText,
                    prasadamMode === 'post' && styles.prasadamOptionTextActive,
                  ]}
                >
                  By Post
                </Text>
              </Pressable>
            </View>

            {prasadamMode === 'post' && (
              <>
                <Text style={styles.label}>Postal Address</Text>
                <TextInput
                  style={[styles.input, styles.inputMultiline]}
                  placeholder="Postal Address"
                  placeholderTextColor={Colors.textDark + '8C'}
                  multiline
                  value={address}
                  onChangeText={setAddress}
                />

                <Text style={styles.label}>City</Text>
                <TextInput
                  style={styles.input}
                  placeholder="City"
                  placeholderTextColor={Colors.textDark + '8C'}
                  value={city}
                  onChangeText={setCity}
                />

                <Text style={styles.label}>State</Text>
                <TextInput
                  style={styles.input}
                  placeholder="State"
                  placeholderTextColor={Colors.textDark + '8C'}
                  value={state}
                  onChangeText={setState}
                />
              </>
            )}
          </View>

          {/* Captcha */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Captcha Verification</Text>
            <Text style={styles.label}>Captcha Code</Text>
            <View style={styles.captchaBox}>
              <Text style={styles.captchaText}>{captchaValue}</Text>
            </View>
            <Text style={styles.label}>Enter Captcha Code</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Captcha Code"
              placeholderTextColor={Colors.textDark + '8C'}
              value={captchaInput}
              onChangeText={setCaptchaInput}
            />
          </View>

          {/* Bank + UPI details */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sodematha A/c Details</Text>
            <Text style={styles.bankLine}>Sode Shrivadiraja Mutt</Text>
            <Text style={styles.bankLine}>Account No - 520141001126020</Text>
            <Text style={styles.bankLine}>IFSC Code - UBIN0901164</Text>
            <Text style={styles.bankLine}>Bank - Union bank</Text>
            <Text style={styles.bankLine}>Branch : Sirsi</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sodematha UPI Payment Details</Text>
            <View style={styles.qrBox}>
              <View style={styles.qrCornerTL} />
              <View style={styles.qrCornerTR} />
              <View style={styles.qrCornerBL} />
              <View style={styles.qrCornerBR} />
              <Text style={styles.qrText}>UPI QR CODE</Text>
            </View>
            <Text style={[styles.bankNote, { marginTop: 10 }]}>
              Note * Make direct seva / kanike using Sodematha UPI and share payment details to{' '}
              <Text style={styles.bankEmail}>seva@sodematha.in</Text>
            </Text>
          </View>

          <Pressable style={styles.payBtn}>
            <Text style={styles.payBtnText}>{translate('pay_now') || 'Pay Now'}</Text>
          </Pressable>

          <View style={{ height: 24 }} />
        </ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ivory },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 24, paddingTop: 8 },
  header: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 34, // bring "Sodematha / E-Kanike" further down
    marginTop: 48,
  },
  headerLogo: { width: 78, height: 78, marginBottom: 28 },
  headerTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: Colors.softGold,
    letterSpacing: 0.6,
  },
  headerSub: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginTop: 4,
  },
  headerLine: {
    width: 120,
    height: 3,
    backgroundColor: Colors.primaryGold,
    borderRadius: 999,
    marginTop: 10,
  },
  card: {
    backgroundColor: Colors.cardGradientTop,
    borderRadius: 22,
    borderWidth: 1.2,
    borderColor: Colors.cardBorder,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: Colors.textDark, marginBottom: 12 },
  cardSub: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textDark + 'CC',
  },
  label: { fontSize: 13, fontWeight: '700', color: Colors.textDark, marginBottom: 6 },
  input: {
    backgroundColor: Colors.cardBase,
    borderRadius: 16,
    borderWidth: 1.1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 13.5,
    color: Colors.textDark,
    marginBottom: 12,
  },
  inputMultiline: { height: 80, textAlignVertical: 'top' },
  validationText: {
    fontSize: 11,
    color: '#F07C2E',
    marginTop: -4,
    marginBottom: 10,
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.cardBase,
    borderRadius: 16,
    borderWidth: 1.1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  dropdownText: { fontSize: 13.5, color: Colors.textDark + '99' },
  chevron: { fontSize: 12, color: Colors.textDark },
  dropdownMenu: {
    marginTop: 4,
    marginBottom: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.cardBase,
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
  prasadamRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
    columnGap: 10,
  },
  prasadamOption: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.cardBase,
    alignItems: 'center',
  },
  prasadamOptionActive: {
    backgroundColor: Colors.primaryGold,
    borderColor: Colors.primaryGold,
  },
  prasadamOptionText: { fontSize: 13, fontWeight: '600', color: Colors.primaryGold },
  prasadamOptionTextActive: { color: '#fff' },
  captchaBox: {
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: Colors.cardBase,
    borderWidth: 1.1,
    borderColor: Colors.cardBorder,
    marginBottom: 10,
  },
  captchaText: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 3,
    color: Colors.textDark,
  },
  bankLine: {
    fontSize: 13.5,
    color: Colors.textDark,
    marginBottom: 4,
  },
  bankNote: {
    fontSize: 13,
    color: Colors.textDark,
  },
  bankEmail: {
    fontWeight: '700',
    color: Colors.primaryGold,
  },
  qrBox: {
    marginTop: 6,
    alignSelf: 'center',
    width: 160,
    height: 160,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.cardBase,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  qrText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
    color: Colors.textDark,
  },
  qrCornerTL: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 26,
    height: 26,
    borderLeftWidth: 3,
    borderTopWidth: 3,
    borderColor: Colors.primaryGold,
  },
  qrCornerTR: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRightWidth: 3,
    borderTopWidth: 3,
    borderColor: Colors.primaryGold,
  },
  qrCornerBL: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    width: 26,
    height: 26,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderColor: Colors.primaryGold,
  },
  qrCornerBR: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderColor: Colors.primaryGold,
  },
  payBtn: {
    height: 50,
    backgroundColor: Colors.primaryGold,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  payBtnText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});
