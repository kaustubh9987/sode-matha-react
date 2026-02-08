import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Colors } from '../constants/colors';
import { supportedLocales } from '../services/languageService';
import type { LocaleCode } from '../services/languageService';

type Props = {
  visible: boolean;
  selected: LocaleCode | null;
  title?: string;
  onClose: () => void;
  onSelect: (code: LocaleCode) => void | Promise<void>;
};

const SHEET_MAX_HEIGHT = 420;

export default function LanguageBottomSheet({
  visible,
  selected,
  title = 'Select language',
  onClose,
  onSelect,
}: Props) {
  const translateY = useRef(new Animated.Value(SHEET_MAX_HEIGHT)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const [isMounted, setIsMounted] = useState(visible);

  useEffect(() => {
    if (visible) setIsMounted(true);
  }, [visible]);

  useEffect(() => {
    if (!isMounted) return;
    if (visible) {
      translateY.setValue(SHEET_MAX_HEIGHT);
      backdropOpacity.setValue(0);
      Animated.parallel([
        Animated.timing(translateY, { toValue: 0, duration: 220, useNativeDriver: true }),
        Animated.timing(backdropOpacity, { toValue: 1, duration: 220, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, { toValue: SHEET_MAX_HEIGHT, duration: 180, useNativeDriver: true }),
        Animated.timing(backdropOpacity, { toValue: 0, duration: 180, useNativeDriver: true }),
      ]).start(({ finished }) => {
        if (finished) setIsMounted(false);
      });
    }
  }, [visible, isMounted, translateY, backdropOpacity]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 6,
        onPanResponderMove: (_, g) => {
          if (g.dy > 0) translateY.setValue(g.dy);
        },
        onPanResponderRelease: (_, g) => {
          const shouldClose = g.dy > 90 || g.vy > 1.1;
          if (shouldClose) onClose();
          else Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
        },
      }),
    [onClose, translateY]
  );

  if (!isMounted) return null;

  return (
    <Modal transparent visible={isMounted} animationType="none" onRequestClose={onClose}>
      <View style={styles.modalRoot}>
        <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>

        <Animated.View
          style={[styles.sheet, { transform: [{ translateY }] }]}
          {...panResponder.panHandlers}
        >
          <View style={styles.handle} />
          <Text style={styles.title}>{title}</Text>

          <View style={styles.list}>
            {supportedLocales.map((lang, idx) => {
              const isActive = selected === lang.code;
              const isLast = idx === supportedLocales.length - 1;
              return (
                <Pressable
                  key={lang.code}
                  style={[styles.row, isActive && styles.rowActive, isLast && styles.rowLast]}
                  onPress={() => onSelect(lang.code)}
                >
                  <Text style={[styles.rowText, isActive && styles.rowTextActive]}>
                    {lang.native} ({lang.name})
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  sheet: {
    maxHeight: SHEET_MAX_HEIGHT,
    backgroundColor: Colors.ivoryBackground,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderColor: Colors.primaryGold + '50',
  },
  handle: {
    alignSelf: 'center',
    width: 56,
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.primaryGold + '70',
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textDark,
    textAlign: 'center',
    marginBottom: 12,
  },
  list: {
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.primaryGold + '70',
    overflow: 'hidden',
    backgroundColor: Colors.ivory,
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.primaryGold + '40',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowActive: {
    backgroundColor: Colors.primaryGold + '18',
  },
  rowText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textDark,
  },
  rowTextActive: {
    color: Colors.maroon,
  },
});

