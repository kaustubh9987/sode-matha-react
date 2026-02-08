import React from 'react';
import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';

const poojaImage = require('../../assets/temple_hero.png');
const screenBackground = require('../../assets/bg_contact_us.png');
const logo = require('../../assets/logosode.png');

const SEVA_ITEMS = [
  { kannada: 'ಕುಂಕುಮಾರ್ಚನೆ (ರಮಾ ದೇವಿಗೆ)', english: 'Kumkumarchane (to Goddess Rama)', amount: 10 },
  { kannada: 'ತುಳಸಿ ಅರ್ಚನೆ (ಶ್ರೀ ತ್ರಿವಿಕ್ರಮ ದೇವರಿಗೆ)', english: 'Tulasi Archane (to Lord Trivikrama)', amount: 25 },
  { kannada: 'ನಂದಾದೀಪ (ತಿಂಗಳ 1 ರ)', english: 'Nandadeepa (for 1 month)', amount: 100 },
  { kannada: 'ತುಲಾಭಾರ (ಸಾಮ್ಯ ರಹಿತ ಮತ್ತು ದಕ್ಷಿಣೆ ಪ್ರತ್ಯೇಕ)', english: 'Tulabhara (materials and dakshina separate)', amount: 100 },
  { kannada: 'ಶ್ರೀ ಭೂತರಾಜರ ವಿಶೇಷ ರಾತ್ರಿ ಪೂಜಾ', english: 'Special Night Pooja of Shri Bhootharaja', amount: 101 },
  { kannada: 'ನಂದಾದೀಪ (ವರ್ಷ 1 ರ)', english: 'Nandadeepa (for 1 year)', amount: 1200 },
  {
    kannada: 'ಮಹಾ ಸರ್ವಸೇವಾ (ರಾತ್ರಿ ವಿಶೇಷ ಭೂತರಾಜರ ಪೂಜಾ ಸಹಿತ)',
    english: 'Maha Sarva Seva (includes special night pooja of Bhootharaja)',
    amount: 1500,
  },
  { kannada: 'ಗೋದಾನ (ದಕ್ಷಿಣೆ ಹೊರತು)', english: 'Godana (dakshina excluded)', amount: 3000 },
  { kannada: 'ಒಂದು ದಿನದ ಸಂಪೂರ್ಣ ಸೇವೆ (ಅನ್ನದಾನ ಸಹಿತ)', english: 'One Day Complete Seva (includes Annadana)', amount: 5001 },
  { kannada: 'ಪ್ರತೃಕ್ತ ಗೋದಾನ (ಮಧ್ಯಮ)', english: 'Symbolic Godana (Medium)', amount: 15000 },
  { kannada: 'ಪ್ರತ್ಯಕ್ಷ ಗೋದಾನ (ಉತ್ತಮ)', english: 'Actual Godana (Superior)', amount: 25000 },
] as const;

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

export default function OnlineSevaScreen() {
  const navigation = useNavigation();
  const { translate } = useLanguage();
  const [addedPoojas, setAddedPoojas] = React.useState<number[]>([]);
  const [date, setDate] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [devoteeName, setDevoteeName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [city, setCity] = React.useState('');
  const [state, setState] = React.useState('');
  const [pincode, setPincode] = React.useState('');
  const [postalAddress, setPostalAddress] = React.useState('');
  const [sameAsAbove, setSameAsAbove] = React.useState(false);
  const [prasadamMode, setPrasadamMode] = React.useState<'personal' | 'post'>('personal');
  const [selectedRashi, setSelectedRashi] = React.useState<string | null>(null);
  const [selectedNakshatra, setSelectedNakshatra] = React.useState<string | null>(null);
  const [selectedGothra, setSelectedGothra] = React.useState<string | null>(null);
  const [selectedPaymentMode, setSelectedPaymentMode] = React.useState<string | null>(null);
  const [rashiOpen, setRashiOpen] = React.useState(false);
  const [nakshatraOpen, setNakshatraOpen] = React.useState(false);
  const [gothraOpen, setGothraOpen] = React.useState(false);
  const [paymentOpen, setPaymentOpen] = React.useState(false);

  const handleAddPooja = (index: number) => {
    setAddedPoojas(prev => [...prev, index]);
  };

  const totalPoojas = addedPoojas.length;
  const addedPoojasSummary = addedPoojas
    .map(i => SEVA_ITEMS[i]?.english)
    .filter(Boolean)
    .join(', ');

  const handleToggleSameAsAbove = () => {
    const newValue = !sameAsAbove;
    setSameAsAbove(newValue);
    if (newValue) {
      setPostalAddress(address);
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={screenBackground} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
      {/* Fixed golden header like Contact / E-Kanike */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.headerBackBtn}>
          <Text style={styles.headerBackText}>←</Text>
        </Pressable>
        <View style={styles.headerCenter}>
          <Image source={logo} style={styles.headerLogo} resizeMode="contain" />
          <Text style={styles.headerTitle}>Sode Matha</Text>
          <Text style={styles.headerSub}>Online Seva</Text>
          <View style={styles.headerLine} />
        </View>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.sectionTitle, styles.sectionTitleLight]}>
          {translate('available_online_sevas') || 'Available Online Sevas'}
        </Text>
        {SEVA_ITEMS.map((item, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.cardImageWrap}>
              <Image source={poojaImage} style={styles.cardImage} resizeMode="cover" />
              <View style={styles.cardNumberBadge}>
                <Text style={styles.cardNumberText}>{String(i + 1).padStart(2, '0')}</Text>
              </View>
            </View>
            <Text style={styles.cardKannada}>{item.kannada}</Text>
            <Text style={styles.cardTitle}>{item.english}</Text>
            <View style={styles.cardRow}>
              <Text style={styles.amount}>{`₹${item.amount.toLocaleString('en-IN')}`}</Text>
              <Pressable style={styles.addBtn} onPress={() => handleAddPooja(i)}>
                <Text style={styles.addBtnText}>{translate('add_pooja') || 'Add Pooja'}</Text>
              </Pressable>
            </View>
          </View>
        ))}

        {/* Pooja summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total poojas added:</Text>
          <Text style={styles.summaryValue}>{totalPoojas}</Text>
          <Text style={[styles.summaryLabel, { marginTop: 8 }]}>Selected poojas:</Text>
          <Text style={styles.summaryList}>{addedPoojasSummary || '-'}</Text>
        </View>

        {/* Devotee details */}
        <Text style={styles.sectionTitle}>Devotee Details</Text>
        <View style={styles.formCard}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Date (DD/MM/YYYY)</Text>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/YYYY"
              value={date}
              onChangeText={setDate}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Phone Number</Text>
            <TextInput
              style={styles.input}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Devotee Name</Text>
            <TextInput style={styles.input} value={devoteeName} onChangeText={setDevoteeName} />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <TextInput
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <Text style={styles.hintText}>We will never share your email with anyone else.</Text>
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Address</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              multiline
              value={address}
              onChangeText={setAddress}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>City</Text>
            <TextInput style={styles.input} value={city} onChangeText={setCity} />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>State</Text>
            <TextInput style={styles.input} value={state} onChangeText={setState} />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Pincode</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              value={pincode}
              onChangeText={setPincode}
            />
          </View>

          {/* Dropdown-like fields (non-interactive placeholders for now) */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Select Rashi</Text>
            <Pressable
              style={styles.selectRow}
              onPress={() => {
                setRashiOpen(open => !open);
                setNakshatraOpen(false);
                setGothraOpen(false);
                setPaymentOpen(false);
              }}
            >
              <Text style={styles.selectText}>{selectedRashi || 'Select Rashi'}</Text>
              <Text style={styles.dropdownIcon}>{rashiOpen ? '⌃' : '⌄'}</Text>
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
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Select Nakshatra</Text>
            <Pressable
              style={styles.selectRow}
              onPress={() => {
                setNakshatraOpen(open => !open);
                setRashiOpen(false);
                setGothraOpen(false);
                setPaymentOpen(false);
              }}
            >
              <Text style={styles.selectText}>{selectedNakshatra || 'Select Nakshatra'}</Text>
              <Text style={styles.dropdownIcon}>{nakshatraOpen ? '⌃' : '⌄'}</Text>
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
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Select Gothra</Text>
            <Pressable
              style={styles.selectRow}
              onPress={() => {
                setGothraOpen(open => !open);
                setRashiOpen(false);
                setNakshatraOpen(false);
                setPaymentOpen(false);
              }}
            >
              <Text style={styles.selectText}>{selectedGothra || 'Select Gothra'}</Text>
              <Text style={styles.dropdownIcon}>{gothraOpen ? '⌃' : '⌄'}</Text>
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
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Select Payment Mode</Text>
            <Pressable
              style={styles.selectRow}
              onPress={() => {
                setPaymentOpen(open => !open);
                setRashiOpen(false);
                setNakshatraOpen(false);
                setGothraOpen(false);
              }}
            >
              <Text style={styles.selectText}>{selectedPaymentMode || 'Select Payment Mode'}</Text>
              <Text style={styles.dropdownIcon}>{paymentOpen ? '⌃' : '⌄'}</Text>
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
        </View>

        {/* Seva list section */}
        <Text style={styles.sectionTitle}>Seva List</Text>
        <View style={styles.formCard}>
          <Text style={styles.inputLabel}>
            Seva Name: <Text style={styles.boldText}>ಪ್ರತ್ಯಕ್ಷ ಗೋದಾನ (ಉತ್ತಮ)</Text>
          </Text>
          <Text style={[styles.inputLabel, { marginTop: 8 }]}>
            Amount: <Text style={styles.boldText}>₹25,000</Text>
          </Text>
        </View>

        {/* Prasadam collection details */}
        <Text style={styles.sectionTitle}>Prasadam Collection Details</Text>
        <View style={styles.formCard}>
          <Text style={styles.inputLabel}>Collect Prasadam (Required)</Text>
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
              style={[
                styles.prasadamOption,
                prasadamMode === 'post' && styles.prasadamOptionActive,
              ]}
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
              <View style={[styles.inputGroup, { marginTop: 16 }]}>
                <Text style={styles.inputLabel}>Postal Address (Required)</Text>
                <TextInput
                  style={[styles.input, styles.multilineInput]}
                  multiline
                  value={postalAddress}
                  onChangeText={setPostalAddress}
                />
              </View>
              <Pressable style={styles.checkboxRow} onPress={handleToggleSameAsAbove}>
                <View style={[styles.checkboxBox, sameAsAbove && styles.checkboxBoxChecked]}>
                  {sameAsAbove && <View style={styles.checkboxInner} />}
                </View>
                <Text style={styles.checkboxLabel}>Same as above address</Text>
              </Pressable>
            </>
          )}
        </View>

        {/* Pay now */}
        <Pressable style={styles.payNowBtn}>
          <Text style={styles.payNowText}>Pay Now</Text>
        </Pressable>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ivory },
  header: {
    height: 220,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 30, // bring "Sode Matha / Online Seva" further down
    paddingTop: 44,
  },
  headerBackBtn: {
    position: 'absolute',
    left: 8,
    top: 34,
    padding: 8,
  },
  headerBackText: { fontSize: 24, color: Colors.primaryGold, fontWeight: '600' },
  headerCenter: {
    alignItems: 'center',
  },
  headerLogo: { width: 64, height: 64, marginBottom: 10 },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FBE6A2', // lighter gold shade
    letterSpacing: 0.6,
  },
  headerSub: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginTop: 4,
  },
  headerLine: {
    width: 96,
    height: 3,
    backgroundColor: Colors.primaryGold,
    borderRadius: 999,
    marginTop: 8,
  },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 24, paddingTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.textDark, marginBottom: 16 },
  sectionTitleLight: { color: '#fff' },
  card: {
    backgroundColor: Colors.parchment,
    borderRadius: 18,
    borderWidth: 1.4,
    borderColor: Colors.primaryGold + '80',
    padding: 12,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  cardImageWrap: {
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.primaryGold + '60',
  },
  cardImage: {
    width: '100%',
    height: 120,
  },
  cardNumberBadge: {
    position: 'absolute',
    left: 10,
    top: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.parchment,
    borderWidth: 1,
    borderColor: Colors.primaryGold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardNumberText: { fontSize: 13, fontWeight: '700', color: Colors.primaryGold },
  cardTitle: { fontSize: 15, fontWeight: '600', color: Colors.textDark },
  cardKannada: { fontSize: 13, color: Colors.textMuted, marginBottom: 2 },
  cardRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, justifyContent: 'space-between' },
  amount: { fontSize: 16, fontWeight: '800', color: Colors.primaryGold },
  addBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.primaryGold,
    borderRadius: 20,
  },
  addBtnText: { fontSize: 13, fontWeight: '600', color: '#fff' },
  summaryCard: {
    marginTop: 8,
    marginBottom: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#fff8e8',
    borderWidth: 1,
    borderColor: Colors.primaryGold + '30',
  },
  summaryLabel: { fontSize: 13, color: Colors.textMuted },
  summaryValue: { fontSize: 16, fontWeight: '700', color: Colors.textDark, marginTop: 4 },
  summaryList: { fontSize: 13, color: Colors.textDark, marginTop: 4 },
  formCard: {
    backgroundColor: Colors.ivory,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.primaryGold + '35',
    padding: 16,
    marginBottom: 24,
  },
  inputGroup: { marginBottom: 12 },
  inputLabel: { fontSize: 13, fontWeight: '500', color: Colors.textDark, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#e1cfa5',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    fontSize: 14,
    color: Colors.textDark,
  },
  multilineInput: { minHeight: 72, textAlignVertical: 'top' },
  hintText: { fontSize: 11, color: Colors.textMuted, marginTop: 4 },
  selectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e1cfa5',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  selectText: { fontSize: 14, color: Colors.textDark },
  dropdownIcon: { fontSize: 16, color: Colors.textDark },
  dropdownMenu: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#e1cfa5',
    borderRadius: 12,
    backgroundColor: '#fffef7',
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e6d6b4',
  },
  dropdownItemText: { fontSize: 14, color: Colors.textDark },
  boldText: { fontWeight: '700', color: Colors.textDark },
  prasadamRow: { flexDirection: 'row', marginTop: 12, columnGap: 12 },
  prasadamOption: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primaryGold + '60',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  prasadamOptionActive: {
    backgroundColor: Colors.primaryGold,
    borderColor: Colors.primaryGold,
  },
  prasadamOptionText: { fontSize: 13, fontWeight: '600', color: Colors.primaryGold },
  prasadamOptionTextActive: { color: '#fff' },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  checkboxBox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#c4b38a',
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: Colors.primaryGold,
    borderColor: Colors.primaryGold,
  },
  checkboxInner: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: '#fff',
  },
  checkboxLabel: { fontSize: 13, color: Colors.textDark },
  payNowBtn: {
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 24,
    backgroundColor: Colors.primaryGold,
    alignItems: 'center',
  },
  payNowText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});
