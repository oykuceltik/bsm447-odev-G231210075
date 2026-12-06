import { View, Text, StyleSheet } from 'react-native';

// Detay ekranı. Gösterilecek söz route.params içinde gelir (global değişken yok).
export default function DetayEkrani({ route }) {
  const { soz } = route.params;

  return (
    <View style={styles.kapsayici}>
      <Text style={styles.soz}>{soz.quote}</Text>
      <Text style={styles.yazar}>— {soz.author}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, padding: 20, justifyContent: 'center' },
  soz: { fontSize: 20, marginBottom: 12 },
  yazar: { fontSize: 16, color: 'gray', textAlign: 'right' },
});