import { useState } from 'react';
import { ScrollView, Pressable, Text, View } from 'react-native';

import { buildWeeks } from '@annual-calendar/core';

import { useCalendar } from '../state';
import { styles } from '../theme';

import { KeeperSlots } from './cells';

export function KeepersSheet() {
  const { year, data, setKeeper } = useCalendar();
  const [filledOnly, setFilledOnly] = useState(false);
  const weeks = buildWeeks(year).filter((week) => {
    if (!filledOnly) return true;
    return (data.keepers[week.key] ?? []).some((value) => value.trim());
  });

  return (
    <ScrollView>
      <View style={styles.monthNav}>
        <Text style={styles.monthTitle}>Three a week</Text>
        <Pressable style={styles.button} onPress={() => setFilledOnly((current) => !current)}>
          <Text style={styles.buttonText}>{filledOnly ? 'Show all' : 'Filled only'}</Text>
        </Pressable>
      </View>
      <View style={{ marginTop: 10 }}>
        {weeks.map((week) => (
          <View key={week.key} style={styles.keeperRow}>
            <Text style={styles.keeperWeek}>{week.label}</Text>
            <KeeperSlots
              week={week.key}
              values={data.keepers[week.key] ?? []}
              onChange={(index, value) => setKeeper(week.key, index, value)}
            />
          </View>
        ))}
        {weeks.length === 0 ? <Text style={styles.empty}>No filled weeks</Text> : null}
      </View>
    </ScrollView>
  );
}
