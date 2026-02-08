import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';

const templeHero = require('../../assets/temple_hero.png');
const panelCrest = require('../../assets/panel_crest.png');
const swamiLeft = require('../../assets/swami_left.png');
const swamiRight = require('../../assets/swami_right.png');
const logo = require('../../assets/logosode.png');

export default function PeetadhipathiPanel() {
  const { translate } = useLanguage();
  return (
    <View style={styles.container}>
      <Image source={templeHero} style={styles.templeHero} resizeMode="cover" />
      <View style={styles.panelWrap}>
        <Image source={panelCrest} style={styles.panelCrest} resizeMode="stretch" />
        <View style={styles.swamiRow}>
          <View style={styles.swamiLeftWrap}>
            <Image source={swamiLeft} style={styles.swamiImg} resizeMode="cover" />
          </View>
          <View style={styles.swamiRightWrap}>
            <Image source={swamiRight} style={styles.swamiImg} resizeMode="cover" />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 260,
  },
  templeHero: {
    width: '100%',
    height: 430,
    backgroundColor: Colors.beigeBackground,
  },
  panelWrap: {
    alignItems: 'center',
    marginTop: -200,
  },
  panelCrest: {
    width: '100%',
    height: 150,
  },
  swamiRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: -82,
    paddingHorizontal: 30,
  },
  swamiLeftWrap: {
    flex: 1,
    alignItems: 'flex-start',
  },
  swamiRightWrap: {
    flex: 1,
    alignItems: 'flex-end',
  },
  swamiImg: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: Colors.primaryGold + '80',
  },
  swamiName: {},
  crestCenter: {},
  crestLogo: {},
  crestText: {},
});
