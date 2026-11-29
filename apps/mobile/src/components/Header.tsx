import { Pressable, Text, View } from 'react-native';

import { styles } from '../theme';
import { useCalendar } from '../state';

export function Header({ title }: { title: string }) {
  const { year, data, message, changeYear, clearYear, sync, loadFromApi } = useCalendar();
  const filled = Object.values(data.keepers).reduce(
    (total, values) => total + values.filter((value) => value.trim()).length,
    0,
  );

  return (
    <View style={styles.headerRow}>
      <View>
        <Text style={styles.headerTitle}>{title}</Text>
        <Text style={styles.headerMeta}>
          {year} · {filled}/159 keepers · {message}
        </Text>
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.button} onPress={() => changeYear(-1)}>
          <Text style={styles.buttonText}>Previous</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => changeYear(1)}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => void loadFromApi()}>
          <Text style={styles.buttonText}>Pull</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => void sync()}>
          <Text style={styles.buttonText}>Sync</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={clearYear}>
          <Text style={styles.buttonText}>Clear</Text>
        </Pressable>
      </View>
    </View>
  );
}
