import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';

const logo = require('../../assets/logosode.png');

const ABOUT_ITEMS = ['Sode', 'History', 'Daily Worshipped Deities', 'Our Branches', 'Education Institutions', 'Activities', 'Parampara', 'Sri Bhootarajaru', 'Resources'];
const GALLERY_ITEMS = ['Paryaya', 'Photo', 'Video'];

type DrawerProps = {
  onSelectTab: (index: number) => void;
  onNavigate: (screen: string) => void;
  onClose: () => void;
};

export default function TempleDrawer({ onSelectTab, onNavigate, onClose }: DrawerProps) {
  const { translate } = useLanguage();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [sevaOpen, setSevaOpen] = useState(false);

  const closeAndTab = (index: number) => {
    onClose();
    onSelectTab(index);
  };

  const closeAndNav = (screen: string) => {
    onClose();
    onNavigate(screen);
  };

  const Item = ({ icon, label, onPress }: { icon: string; label: string; onPress: () => void }) => (
    <Pressable style={styles.tile} onPress={onPress}>
      <Text style={styles.tileIcon}>{icon}</Text>
      <Text style={styles.tileLabel}>{label}</Text>
    </Pressable>
  );

  const Expand = ({ icon, title, open, setOpen, children }: {
    icon: string;
    title: string;
    open: boolean;
    setOpen: (v: boolean) => void;
    children: React.ReactNode;
  }) => (
    <>
      <Pressable style={styles.tile} onPress={() => setOpen(!open)}>
        <Text style={styles.tileIcon}>{icon}</Text>
        <Text style={styles.tileLabel}>{title}</Text>
        <Text style={styles.chevron}>{open ? '▲' : '▼'}</Text>
      </Pressable>
      {open && <View style={styles.expandChildren}>{children}</View>}
    </>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={logo} style={styles.headerLogo} resizeMode="contain" />
        <Text style={styles.headerTitle}>{translate('sode_matha')}</Text>
      </View>
      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        <Item icon="🏠" label={translate('home')} onPress={() => closeAndTab(0)} />
        <Expand icon="ℹ️" title="About" open={aboutOpen} setOpen={setAboutOpen}>
          {ABOUT_ITEMS.map((title) => (
            <Pressable
              key={title}
              style={styles.subTile}
              onPress={() => {
                const screen = title === 'Daily Worshipped Deities' ? 'DailyDeities' : title === 'Education Institutions' ? 'EducationInstitutions' : title === 'Parampara' ? 'Parampara' : title === 'Activities' ? 'Activities' : title === 'Sri Bhootarajaru' ? 'SriBhootarajaru' : title;
                closeAndNav(screen);
              }}
            >
              <Text style={styles.subTileText}>{title}</Text>
              <Text style={styles.chevronSmall}>›</Text>
            </Pressable>
          ))}
        </Expand>
        <Expand icon="🖼️" title="Gallery" open={galleryOpen} setOpen={setGalleryOpen}>
          {GALLERY_ITEMS.map((title) => (
            <Pressable key={title} style={styles.subTile} onPress={() => closeAndNav(title)}>
              <Text style={styles.subTileText}>{title}</Text>
              <Text style={styles.chevronSmall}>›</Text>
            </Pressable>
          ))}
        </Expand>
        <Item icon="📅" label={translate('events')} onPress={() => closeAndTab(2)} />
        <Expand icon="🕯️" title={translate('seva')} open={sevaOpen} setOpen={setSevaOpen}>
          <Pressable style={styles.subTile} onPress={() => closeAndNav('Gosevaa')}>
            <Text style={styles.subTileText}>Gosevaa</Text>
            <Text style={styles.chevronSmall}>›</Text>
          </Pressable>
          <Pressable style={styles.subTile} onPress={() => closeAndNav('OnlineSeva')}>
            <Text style={styles.subTileText}>Online Seva</Text>
            <Text style={styles.chevronSmall}>›</Text>
          </Pressable>
          <Pressable style={styles.subTile} onPress={() => closeAndNav('EKanike')}>
            <Text style={styles.subTileText}>e-Kanike</Text>
            <Text style={styles.chevronSmall}>›</Text>
          </Pressable>
          <Pressable style={styles.subTile} onPress={() => closeAndNav('DailySeva')}>
            <Text style={styles.subTileText}>Daily Seva</Text>
            <Text style={styles.chevronSmall}>›</Text>
          </Pressable>
        </Expand>
        <Item icon="📞" label={translate('contact_us')} onPress={() => closeAndTab(4)} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.maroon,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primaryGold + '66',
  },
  headerLogo: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.softGold,
    flex: 1,
  },
  list: { flex: 1 },
  listContent: { paddingVertical: 8 },
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  tileIcon: { fontSize: 22, marginRight: 12 },
  tileLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  chevron: { fontSize: 12, color: Colors.primaryGold },
  expandChildren: { paddingLeft: 24, paddingBottom: 8 },
  subTile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  subTileText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.9)',
    flex: 1,
  },
  chevronSmall: { fontSize: 16, color: Colors.primaryGold + 'CC' },
});
