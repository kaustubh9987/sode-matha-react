import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors } from '../constants/colors';

type PlaceholderParams = { title: string };

export default function PlaceholderScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ params: PlaceholderParams }, 'params'>>();
  const title = (route.params as any)?.title ?? 'Coming soon';
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>{String(title)}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.placeholder}>{title} – Coming soon</Text>
      </View>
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
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textDark,
    flex: 1,
  },
  body: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  placeholder: {
    fontSize: 16,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
