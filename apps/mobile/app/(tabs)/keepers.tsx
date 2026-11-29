import { View } from 'react-native';

import { Header } from '@/src/components/Header';
import { KeepersSheet } from '@/src/components/KeepersSheet';
import { styles } from '@/src/theme';

export default function KeepersScreen() {
  return (
    <View style={styles.screen}>
      <Header title="Keepers" />
      <KeepersSheet />
    </View>
  );
}
