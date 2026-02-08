import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppHeader from '../components/AppHeader';
import TempleDrawer from '../components/TempleDrawer';
import HomeScreen from '../screens/HomeScreen';
import PanchangaScreen from '../screens/PanchangaScreen';
import EventsScreen from '../screens/EventsScreen';
import SevaScreen from '../screens/SevaScreen';
import ContactScreen from '../screens/ContactScreen';
import GosevaaSevaScreen from '../screens/GosevaaSevaScreen';
import OnlineSevaScreen from '../screens/OnlineSevaScreen';
import EKanikeScreen from '../screens/EKanikeScreen';
import DailySevaTimingsScreen from '../screens/DailySevaTimingsScreen';
import DailyWorshippedDeitiesScreen from '../screens/DailyWorshippedDeitiesScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';
import LoginScreen from '../screens/LoginScreen';
import EducationInstitutionsScreen from '../screens/EducationInstitutionsScreen';
import InstitutionDetailScreen from '../screens/InstitutionDetailScreen';
import ParamparaScreen from '../screens/ParamparaScreen';
import ParamparaDetailScreen from '../screens/ParamparaDetailScreen';
import ActivitiesScreen from '../screens/ActivitiesScreen';
import SriBhootarajaruScreen from '../screens/SriBhootarajaruScreen';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';

const Stack = createNativeStackNavigator();

function MainTabs({ navigation }: { navigation: any }) {
  const { translate } = useLanguage();
  const [tabIndex, setTabIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const onSevaSelect = (screen: string) => navigation.navigate(screen);
  const onDrawerNavigate = (screen: string) => {
    setDrawerOpen(false);
    if (screen === 'DailyDeities') navigation.navigate('DailyDeities');
    else if (screen === 'EducationInstitutions') navigation.navigate('EducationInstitutions');
    else if (screen === 'Parampara') navigation.navigate('Parampara');
    else if (screen === 'Activities') navigation.navigate('Activities');
    else if (screen === 'SriBhootarajaru') navigation.navigate('SriBhootarajaru');
    else if (['Gosevaa', 'OnlineSeva', 'EKanike', 'DailySeva'].includes(screen)) navigation.navigate(screen);
    else navigation.navigate('Placeholder', { title: screen });
  };

  return (
    <View style={styles.tabContainer}>
      <AppHeader onMenuPress={() => setDrawerOpen(true)} />
      <View style={styles.tabContent}>
        {tabIndex === 0 && <HomeScreen />}
        {tabIndex === 1 && <PanchangaScreen />}
        {tabIndex === 2 && <EventsScreen />}
        {tabIndex === 3 && <SevaScreen onSevaSelect={onSevaSelect} />}
        {tabIndex === 4 && <ContactScreen />}
      </View>
      <View style={styles.tabBar}>
        {[
          { label: translate('home'), icon: '🏠' },
          { label: translate('panchanga'), icon: '📅' },
          { label: translate('events'), icon: '📆' },
          { label: translate('seva'), icon: '🕯️' },
          { label: translate('contact_us'), icon: '📞' },
        ].map((tab, i) => {
          const active = tabIndex === i;
          return (
          <Pressable
            key={i}
            style={[styles.tabItem, active && styles.tabItemActive]}
            onPress={() => setTabIndex(i)}
          >
            <Text style={[styles.tabIcon, active && styles.tabIconActive]}>{tab.icon}</Text>
            <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{tab.label}</Text>
          </Pressable>
        );
        })}
      </View>
      {drawerOpen && (
        <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
          <Pressable style={styles.drawerOverlay} onPress={() => setDrawerOpen(false)} />
          <View style={styles.drawerPanel} pointerEvents="box-none">
            <TempleDrawer
              onSelectTab={(index) => {
                setTabIndex(index);
                setDrawerOpen(false);
              }}
              onNavigate={onDrawerNavigate}
              onClose={() => setDrawerOpen(false)}
            />
          </View>
        </View>
      )}
    </View>
  );
}

export default function MainNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Tabs" component={MainTabs} />
      <Stack.Screen name="Gosevaa" component={GosevaaSevaScreen} />
      <Stack.Screen name="OnlineSeva" component={OnlineSevaScreen} />
      <Stack.Screen name="EKanike" component={EKanikeScreen} />
      <Stack.Screen name="DailySeva" component={DailySevaTimingsScreen} />
      <Stack.Screen name="DailyDeities" component={DailyWorshippedDeitiesScreen} />
      <Stack.Screen name="EducationInstitutions" component={EducationInstitutionsScreen} />
      <Stack.Screen name="InstitutionDetail" component={InstitutionDetailScreen} />
      <Stack.Screen name="Parampara" component={ParamparaScreen} />
      <Stack.Screen name="ParamparaDetail" component={ParamparaDetailScreen} />
      <Stack.Screen name="Activities" component={ActivitiesScreen} />
      <Stack.Screen name="SriBhootarajaru" component={SriBhootarajaruScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Placeholder" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabContainer: { flex: 1, backgroundColor: Colors.ivoryBackground },
  tabContent: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.ivoryBackground,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ddd',
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  tabItemActive: {},
  tabIcon: { fontSize: 20, marginBottom: 2, color: Colors.inactive },
  tabIconActive: { color: Colors.primaryGold },
  tabLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.inactive,
  },
  tabLabelActive: {
    fontWeight: '600',
    color: Colors.primaryGold,
  },
  drawerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  drawerPanel: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '80%',
    maxWidth: 320,
  },
});
