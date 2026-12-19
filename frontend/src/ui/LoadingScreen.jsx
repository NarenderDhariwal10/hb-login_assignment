import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { BrandMark } from './BrandMark';

export function LoadingScreen() {
  return (
    <View style={styles.page}>
      <BrandMark />
      <ActivityIndicator color="#26332E" style={styles.spinner} />
      <Text style={styles.label}>Getting your workspace ready</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F6F7F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: { marginTop: 40 },
  label: { color: '#69736E', fontSize: 13, marginTop: 14 },
});
