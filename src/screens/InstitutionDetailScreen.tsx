import React from 'react';
import {
  Image,
  ImageBackground,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors } from '../constants/colors';
import { INSTITUTION_IMAGES } from '../constants/educationInstitutions';

type InstitutionDetailParams = {
  name: string;
  location: string;
  imageIndex: number;
};

export default function InstitutionDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ params: InstitutionDetailParams }, 'params'>>();
  const params = route.params as InstitutionDetailParams;
  const { name, location, imageIndex } = params ?? { name: '', location: '', imageIndex: 0 };
  const imageSource = INSTITUTION_IMAGES[imageIndex] ?? INSTITUTION_IMAGES[0];

  const openInMaps = () => {
    const query = location ? `${name}, ${location}` : name;
    const encoded = encodeURIComponent(query);
    const url =
      Platform.OS === 'ios'
        ? `https://maps.apple.com/?q=${encoded}`
        : `https://www.google.com/maps/search/?api=1&query=${encoded}`;
    Linking.openURL(url).catch(() => {});
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/education_content_bg.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title} numberOfLines={1}>Institution</Text>
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageWrap}>
          <Image source={imageSource} style={styles.detailImage} resizeMode="cover" />
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.institutionName}>{name}</Text>
          {location ? (
            <View style={styles.locationRow}>
              <Text style={styles.locationLabel}>📍 Location</Text>
              <Text style={styles.locationText}>{location}</Text>
            </View>
          ) : null}
          <Pressable style={styles.mapBtn} onPress={openInMaps}>
            <Text style={styles.mapBtnText}>View on Map</Text>
          </Pressable>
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
    aspectRatio: 16 / 10,
    backgroundColor: Colors.parchmentDark,
  },
  detailImage: {
    width: '100%',
    height: '100%',
  },
  infoCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: Colors.ivory,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.parchmentDark,
    shadowColor: Colors.darkOxidizedGold,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  institutionName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textDark,
    lineHeight: 24,
  },
  locationRow: {
    marginTop: 12,
  },
  locationLabel: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 4,
  },
  locationText: {
    fontSize: 15,
    color: Colors.textDark,
  },
  mapBtn: {
    marginTop: 18,
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: Colors.frameAccent,
    borderRadius: 12,
  },
  mapBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.ivory,
  },
});
