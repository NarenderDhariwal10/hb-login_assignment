import { View, Text, StyleSheet } from 'react-native';

export function BrandMark({ compact = false }) {
  return (
    <View style={styles.wrap}>
      <View style={[styles.mark, compact && styles.markCompact]}>
        <Text style={[styles.plus, compact && styles.plusCompact]}>HB</Text>
        <View style={styles.dot} />
      </View>
      {!compact && (
        <View>
          <Text style={styles.name}>HB+ WORKSPACE</Text>
          <Text style={styles.caption}>PEOPLE, IN MOTION</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  mark: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#D5F36A',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  markCompact: { width: 36, height: 36, borderRadius: 12 },
  plus: { color: '#16231F', fontSize: 15, fontWeight: '900', letterSpacing: -1 },
  plusCompact: { fontSize: 13 },
  dot: {
    position: 'absolute',
    right: 7,
    top: 7,
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#56731F',
  },
  name: { color: '#17221F', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  caption: { color: '#78817D', fontSize: 9, letterSpacing: 1.2, marginTop: 4 },
});
