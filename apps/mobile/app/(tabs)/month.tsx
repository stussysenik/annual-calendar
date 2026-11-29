import { View } from 'react-native';

import { Header } from '@/src/components/Header';
import { MonthSheet } from '@/src/components/MonthSheet';
import { styles } from '@/src/theme';

export default function MonthScreen() {
  return (
    <View style={styles.screen}>
      <Header title="Month sheet" />
      <MonthSheet />
    </View>
  );
}
