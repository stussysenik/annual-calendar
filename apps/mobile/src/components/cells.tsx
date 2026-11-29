import { Text, TextInput, View } from 'react-native';

import { dayLabel, isWeekend, monthLabel } from '@annual-calendar/core';

import { styles } from '../theme';

type DayCellProps = {
  day: string;
  value: string;
  muted?: boolean;
  compact?: boolean;
  onChange: (value: string) => void;
};

export function DayCell({ day, value, muted = false, compact = false, onChange }: DayCellProps) {
  const first = day.endsWith('-01');
  const label = first ? monthLabel(day).slice(0, 3) : dayLabel(day);
  const width = compact ? styles.monthCell : styles.dayCell;

  return (
    <View style={[width, isWeekend(day) && styles.dayWeekend, muted && styles.dayMuted]}>
      <Text style={styles.dayNumber}>{label}</Text>
      <TextInput style={styles.dayInput} value={value} onChangeText={onChange} multiline />
    </View>
  );
}

type KeeperInputProps = {
  week: string;
  index: number;
  value: string;
  onChange: (value: string) => void;
};

export function KeeperInput({ week, index, value, onChange }: KeeperInputProps) {
  return (
    <TextInput
      style={styles.keeperInput}
      value={value}
      onChangeText={onChange}
      placeholder={`Keeper ${index + 1}`}
      placeholderTextColor="rgba(0, 0, 0, 0.30)"
      accessibilityLabel={`${week} keeper ${index + 1}`}
    />
  );
}

export function KeeperSlots({
  week,
  values,
  onChange,
}: {
  week: string;
  values: string[];
  onChange: (index: number, value: string) => void;
}) {
  return (
    <View style={styles.keeperSlots}>
      {[0, 1, 2].map((index) => (
        <TextInput
          key={`${week}-${index}`}
          style={styles.keeperSlot}
          value={values[index] ?? ''}
          onChangeText={(value) => onChange(index, value)}
          placeholder={`Keeper ${index + 1}`}
          placeholderTextColor="rgba(0, 0, 0, 0.30)"
        />
      ))}
    </View>
  );
}
