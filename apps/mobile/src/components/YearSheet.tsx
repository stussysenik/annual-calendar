import { ScrollView, Text, View } from 'react-native';

import { buildWeeks, MAX_KEEPERS } from '@annual-calendar/core';

import { useCalendar } from '../state';
import { styles, weekdays } from '../theme';

import { DayCell, KeeperInput } from './cells';

export function YearSheet() {
  const { year, data, setNote, setKeeper } = useCalendar();
  const weeks = buildWeeks(year);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={[styles.sheet, { width: 822 }]}>
        <View style={styles.weekdayRow}>
          <Text style={styles.weekdayLabel}>Week</Text>
          {weekdays.map((day) => (
            <Text key={day} style={styles.weekdayName}>
              {day}
            </Text>
          ))}
        </View>
        {weeks.map((week) => {
          const keepers = data.keepers[week.key] ?? [];
          return (
            <View key={week.key} style={styles.weekRow}>
              <View style={styles.weekMeta}>
                <Text style={styles.weekLabel}>{week.label}</Text>
                {Array.from({ length: MAX_KEEPERS }, (_, index) => (
                  <KeeperInput
                    key={`${week.key}-${index}`}
                    week={week.key}
                    index={index}
                    value={keepers[index] ?? ''}
                    onChange={(value) => setKeeper(week.key, index, value)}
                  />
                ))}
              </View>
              {week.days.map((day) => (
                <DayCell
                  key={day}
                  day={day}
                  value={data.notes[day] ?? ''}
                  muted={!week.inYear}
                  onChange={(value) => setNote(day, value)}
                />
              ))}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
