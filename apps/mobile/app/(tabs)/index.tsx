import { View } from 'react-native';

import { Header } from '@/src/components/Header';
import { YearSheet } from '@/src/components/YearSheet';
import { styles } from '@/src/theme';

export default function YearScreen() {
  return (
    <View style={styles.screen}>
      <Header title="Year sheet" />
      <YearSheet />
    </View>
  );
}
