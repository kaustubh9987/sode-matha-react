import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Colors } from '../constants/colors';

const bgContact = require('../../assets/bg_contact_us.png');
const logo = require('../../assets/logosode.png');

const LOCATIONS = [
  { title: 'Sri Sode Vadiraja Matha', address: 'Carstreet, Udupi', phone: '+91 820 2524004' },
  { title: 'Sri Sode Vadiraja Matha', address: 'Sonda, Sirsi Taluk', phone: '+91 9483357005, +91 8277123333' },
  { title: 'Sri Sode Vadiraja Matha', address: 'Gokarna', phone: '9449640074, 08386-257859' },
  { title: 'Sri Sode Vadiraja Matha', address: 'Kumbhasi', phone: '9141348548' },
  { title: 'Sri Kamadhenu Gosamrakshana Trust', address: 'Hoovinakere', phone: '8431273542' },
  { title: 'Sri Sode Vadiraja Matha', address: 'Renjala', phone: '9902199431' },
  { title: 'Madhyavata Matha', address: 'Naddantadi', phone: '--- --- ----' },
  { title: 'Sri Sode Vadiraja Matha', address: 'Narala', phone: '9449936717' },
  { title: 'Hanuman Temple Nadavaramba', address: 'Thrissur, Kerala', phone: '09844753084' },
  { title: 'Sri Sode Vadiraja Matha', address: 'T Nagar, Chennai', phone: '09092946633' },
];

const PRO_SECTIONS = [
  { title: 'Bangalore', people: ['Shri Manjunatha Hatwar\n94482 24633, 861 8532637', 'Shri Vasudev G\n97310 55695', 'Shri Sudhanva G M\n98450 55006', 'Shri Nagaraj D Jannu\n93412 39838'] },
  { title: 'Mysore', people: ['Shri Shrinivas B V\n+91 98865 45993'] },
  { title: 'Hubli & Dharwad', people: ['Shri Girish Raikar\n99801 97166'] },
  { title: 'Bangalore & Other Cities of KA', people: ['Shri Adaviraya Uttanuru\n+91 94484 49333'] },
  { title: 'Tumakuru', people: ['Shri Kishore Bhat\n9916940151 / 7892 378840'] },
  { title: 'NarayanaPet, Hyderabad, AP & Telangana', people: ['Shri Shripad Kulkarni\n+91 8186 867676'] },
];

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <ImageBackground source={bgContact} style={StyleSheet.absoluteFill} resizeMode="cover">
        <View style={styles.header}>
          <Image source={logo} style={styles.headerLogo} resizeMode="contain" />
          <Text style={styles.headerTitle}>Sodematha</Text>
          <Text style={styles.headerSub}>Contact Us</Text>
          <View style={styles.headerLine} />
        </View>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Temple Locations</Text>
            <Text style={styles.cardSub}>Click on address to view in the map</Text>
            {LOCATIONS.map((loc, i) => (
            <View key={i} style={styles.locationRow}>
                <View style={styles.locationIcon}>
                  <Text style={styles.locationNumber}>{String(i + 1).padStart(2, '0')}</Text>
                </View>
                <View style={styles.locationBody}>
                  <Text style={styles.locationTitle}>{loc.title}</Text>
                  <Text style={styles.locationText}>{loc.address}</Text>
                  <Text style={styles.locationPhone}>{loc.phone}</Text>
                </View>
              </View>
            ))}
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Map</Text>
            <Text style={styles.cardSub}>Live location view (coming soon)</Text>
            <View style={styles.mapPlaceholder} />
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Write Us</Text>
            <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor={Colors.textDark + '8C'} />
            <TextInput style={styles.input} placeholder="Email" placeholderTextColor={Colors.textDark + '8C'} keyboardType="email-address" />
            <Text style={styles.note}>We'll never share your email with anyone else.</Text>
            <TextInput style={styles.input} placeholder="Mobile Number" placeholderTextColor={Colors.textDark + '8C'} keyboardType="phone-pad" />
            <TextInput style={[styles.input, styles.inputMultiline]} placeholder="Your Message" placeholderTextColor={Colors.textDark + '8C'} multiline />
            <View style={styles.sendBtn}>
              <Text style={styles.sendBtnText}>Send Now</Text>
            </View>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Public Relationship Officers (PRO)</Text>
            <Text style={styles.proNote}>
              Devotees can connect with respected PROs for sanchara details of SriPaadangalavaru and will assist devotees with respect to arrangements of Pooja and Paada Pooja.
            </Text>
            {PRO_SECTIONS.map((sec, i) => (
              <ProSection key={i} section={sec} />
            ))}
          </View>
          <View style={styles.footer}>
            <Text style={styles.footerTitle}>Sode Matha</Text>
            <View style={styles.footerLine} />
            <Text style={styles.footerCopy}>© {new Date().getFullYear()} Sode Matha. All Rights Reserved.</Text>
          </View>
          <View style={{ height: 24 }} />
        </ScrollView>
      </ImageBackground>
    </View>
  );
}

function ProSection({ section }: { section: { title: string; people: string[] } }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <View style={styles.proSection}>
      <View style={styles.proHeader}>
        <Text style={styles.proTitle}>{section.title}</Text>
        <Text style={styles.proChevron} onPress={() => setExpanded(!expanded)}>{expanded ? '▲' : '▼'}</Text>
      </View>
      {expanded && section.people.map((p, i) => (
        <View key={i} style={styles.proPerson}>
          <Text style={styles.proIcon}>👤</Text>
          <Text style={styles.proText}>{p}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 20, paddingTop: 8 },
  header: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 18,
    marginTop: 32, // push logo and titles down from status bar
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
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textDark,
    marginBottom: 6,
  },
  cardSub: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textDark + 'CC',
    marginBottom: 12,
  },
  locationRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
  locationIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.primaryGold,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationNumber: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.textDark,
  },
  locationBody: { flex: 1 },
  locationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textDark,
  },
  locationText: { fontSize: 13, color: Colors.textDark + 'F2', marginTop: 3 },
  locationPhone: { fontSize: 13, fontWeight: '600', color: Colors.textDark + 'F2', marginTop: 4 },
  mapPlaceholder: {
    height: 150,
    backgroundColor: Colors.cardBase,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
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
  note: {
    fontSize: 11.5,
    color: Colors.textDark + 'B3',
    marginBottom: 12,
  },
  sendBtn: {
    height: 50,
    backgroundColor: Colors.cardBorder,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  sendBtnText: {
    fontSize: 15,
    fontWeight: '900',
    color: Colors.textDark,
  },
  proNote: {
    fontSize: 12.5,
    fontStyle: 'italic',
    color: Colors.textDark + 'D9',
    lineHeight: 18,
    marginBottom: 12,
  },
  proSection: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: Colors.cardBorder },
  proHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  proTitle: { fontSize: 15, fontWeight: '700', color: Colors.textDark, flex: 1 },
  proChevron: { fontSize: 18, color: Colors.textDark },
  proPerson: { flexDirection: 'row', marginBottom: 8 },
  proIcon: { fontSize: 18, marginRight: 8 },
  proText: { fontSize: 13, fontWeight: '500', color: Colors.textDark + 'F2', flex: 1, lineHeight: 18 },
  footer: { alignItems: 'center', marginTop: 6 },
  footerTitle: { fontSize: 16, fontWeight: '700', color: Colors.softGold },
  footerLine: { width: 56, height: 2, backgroundColor: Colors.primaryGold, borderRadius: 999, marginVertical: 6 },
  footerCopy: { fontSize: 11.5, color: 'rgba(255,255,255,0.85)', textAlign: 'center' },
});
