import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { buildMonths } from '@annual-calendar/core';

import { useCalendar } from '../state';
import { styles, weekdays } from '../theme';

import { DayCell } from './cells';

export function MonthSheet() {
  const { year, data, setNote } = useCalendar();
  const [index, setIndex] = useState(() => new Date().getMonth());
  const months = buildMonths(year);
  const month = months[index] ?? months[0];

  useEffect(() => setIndex(0), [year]);

  if (!month) return null;

  return (
    <ScrollView>
      <View style={styles.monthNav}>
        <Pressable
          style={styles.button}
          onPress={() => setIndex((current) => Math.max(0, current - 1))}
        >
          <Text style={styles.buttonText}>Previous</Text>
        </Pressable>
        <Text style={styles.monthTitle}>
          {month.label} {year}
        </Text>
        <Pressable
          style={styles.button}
          onPress={() => setIndex((current) => Math.min(months.length - 1, current + 1))}
        >
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
      <View style={styles.sheet}>
        <View style={styles.weekdayRow}>
          {weekdays.map((day) => (
            <Text key={day} style={[styles.weekdayName, { width: undefined, flex: 1 }]}>
              {day.slice(0, 3)}
            </Text>
          ))}
        </View>
        {month.weeks.map((week, row) => (
          <View key={`${month.key}-${row}`} style={styles.monthRow}>
            {week.map((day) => (
              <DayCell
                key={day}
                day={day}
                value={data.notes[day] ?? ''}
                muted={!day.startsWith(month.key)}
                compact
                onChange={(value) => setNote(day, value)}
              />
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
