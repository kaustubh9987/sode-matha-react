import React, { useMemo, useRef, useState } from 'react';
import {
  Image,
  ImageBackground,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { Colors } from '../constants/colors';
import { loadPanchanga, loadFestivals } from '../services/panchangaLoader';
import { dateKey } from '../models/panchangaModel';
import type { PanchangaModel } from '../models/panchangaModel';

const bgPanchanga = require('../../assets/bg_panchanga.png');
const frameCalendar = require('../../assets/frame_calendar.png');
const frameParchment = require('../../assets/frame_parchment.png');

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function PanchangaCalendar({
  currentMonth,
  selectedDate,
  festivalsByDate,
  onMonthChange,
  onDateSelect,
}: {
  currentMonth: Date;
  selectedDate: Date | null;
  festivalsByDate: Record<string, string>;
  onMonthChange: (d: Date) => void;
  onDateSelect: (d: Date) => void;
}) {
  const { width } = useWindowDimensions();
  const first = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const last = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
  const startWeekday = first.getDay();
  const daysInMonth = last.getDate();
  const leadingEmpty = startWeekday;
  const dayCells: (number | null)[] = [];
  for (let i = 0; i < leadingEmpty; i++) dayCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) dayCells.push(d);

  const prevMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };
  const nextMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  // Enable horizontal swipe gestures to change months.
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 20 && Math.abs(gestureState.dy) < 20,
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx > 40) {
          prevMonth();
        } else if (gestureState.dx < -40) {
          nextMonth();
        }
      },
    })
  ).current;

  return (
    <View style={styles.calendarWrap} {...panResponder.panHandlers}>
      {/*
        Decorative calendar frame. We size it close to screen width and then
        place the actual calendar slightly inset so that it sits neatly inside
        the inner box of the frame.
      */}
      <Image
        source={frameCalendar}
        style={[
          styles.frame,
          { width: width * 0.9, height: width * 0.9 },
        ]}
        resizeMode="contain"
      />
      <View
        style={[
          styles.calendarInner,
          {
            width: width * 0.6,
            // Push the calendar slightly further down so that
            // the month title and arrows are fully visible below
            // the ornate top portion of the frame.
            marginTop: width * 0.19,
          },
        ]}
      >
        <View style={styles.monthRow}>
          <Pressable onPress={prevMonth} style={styles.monthBtn}>
            <Text style={styles.monthBtnText}>‹</Text>
          </Pressable>
          <Text style={styles.monthTitle}>
            {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </Text>
          <Pressable onPress={nextMonth} style={styles.monthBtn}>
            <Text style={styles.monthBtnText}>›</Text>
          </Pressable>
        </View>
        <View style={styles.weekRow}>
          {WEEKDAYS.map((d) => (
            <Text key={d} style={styles.weekDay}>{d}</Text>
          ))}
        </View>
        <View style={styles.daysGrid}>
          {dayCells.map((d, i) => {
            if (d === null) return <View key={`e-${i}`} style={styles.dayCell} />;
            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d);
            const key = dateKey(date);
            const isSelected = selectedDate && dateKey(selectedDate) === key;
            const isToday =
              date.getDate() === new Date().getDate() &&
              date.getMonth() === new Date().getMonth() &&
              date.getFullYear() === new Date().getFullYear();
            const festival = festivalsByDate[key];
            return (
              <Pressable
                key={key}
                style={[
                  styles.dayCell,
                  isSelected && styles.daySelected,
                  isToday && !isSelected && styles.dayToday,
                ]}
                onPress={() => onDateSelect(date)}
              >
                <Text style={[styles.dayNum, isSelected && styles.dayNumSelected]}>{d}</Text>
                {festival ? <Text style={styles.festivalDot}>•</Text> : null}
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

function PanchangaDetails({ data }: { data: PanchangaModel | null }) {
  const { translate } = useLanguage();
  const fields = data
    ? [
        ['ayana', data.ayana],
        ['rutu', data.rutu],
        ['masa', data.masa],
        ['paksha', data.paksha],
        ['tithi', data.tithi],
        ['vasara', data.vasara],
        ['nakshatra', data.nakshatra],
        ['yoga', data.yoga],
        ['karana', data.karana],
        ['masa_niyamaka', data.masaNiyamaka],
        ['rahukala', data.rahukala],
        ['yamaganda', data.yamaganda],
        ['festival', data.festival || '—'],
      ]
    : [
        'ayana', 'rutu', 'masa', 'paksha', 'tithi', 'vasara', 'nakshatra',
        'yoga', 'karana', 'masa_niyamaka', 'rahukala', 'yamaganda', 'festival',
      ].map((k) => [k, '—']);

  return (
    <View style={styles.detailsWrap}>
      <Image source={frameParchment} style={styles.parchmentImg} resizeMode="contain" />
      <View style={styles.detailsInner}>
        {(fields as [string, string][]).map(([key, value]) => (
          <View key={key} style={styles.detailRow}>
            <Text style={styles.detailLabel}>{translate(key)}</Text>
            <Text style={styles.detailValue}>{value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function PanchangaScreen() {
  const { translate } = useLanguage();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const { panchangaMap, festivalsMap } = useMemo(() => {
    const panchangaMap = loadPanchanga();
    const festivalsMap = loadFestivals();
    return { panchangaMap, festivalsMap };
  }, []);

  const selectedData = selectedDate ? panchangaMap[dateKey(selectedDate)] : null;

  return (
    <View style={styles.container}>
      <ImageBackground source={bgPanchanga} style={StyleSheet.absoluteFill} resizeMode="cover">
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.header}>{translate('panchanga_header')}</Text>
          <PanchangaCalendar
            currentMonth={currentMonth}
            selectedDate={selectedDate}
            festivalsByDate={festivalsMap}
            onMonthChange={setCurrentMonth}
            onDateSelect={(d) => {
              setSelectedDate(d);
              setCurrentMonth(new Date(d.getFullYear(), d.getMonth()));
            }}
          />
          <PanchangaDetails data={selectedData} />
          <View style={{ height: 24 }} />
        </ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 12, paddingBottom: 24 },
  header: {
    fontSize: 25,
    fontWeight: '700',
    color: Colors.textDark,
    textAlign: 'center',
    marginVertical: 12,
  },
  calendarWrap: {
    alignItems: 'center',
    marginVertical: 16,
  },
  frame: {
    position: 'absolute',
  },
  calendarInner: {
    minWidth: 180,
    paddingVertical: 10,
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  monthBtn: { padding: 4 },
  monthBtnText: { fontSize: 24, color: '#000', fontWeight: '900' },
  monthTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textDark,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  weekDay: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textDark,
    flex: 1,
    textAlign: 'center',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  daySelected: {
    backgroundColor: Colors.primaryGold,
    borderRadius: 4,
  },
  dayToday: {
    borderWidth: 1,
    borderColor: Colors.primaryGold,
    borderRadius: 4,
  },
  dayNum: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textDark,
  },
  dayNumSelected: { color: '#fff' },
  festivalDot: { fontSize: 8, color: Colors.primaryGold, marginTop: 0 },
  detailsWrap: {
    alignItems: 'center',
    marginTop: 32,
  },
  parchmentImg: {
    width: '100%',
    height: 380,
    position: 'absolute',
  },
  detailsInner: {
    marginHorizontal: 40,
    marginTop: 48,
    paddingHorizontal: 24,
    paddingVertical: 20,
    minWidth: 220,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  detailLabel: {
    width: 130,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textDark,
  },
  detailValue: {
    flex: 1,
    fontSize: 12,
    color: Colors.textDark,
  },
});
