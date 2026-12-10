import { ScrollView, Text, Pressable, StyleSheet } from 'react-native';

// Detay ekranı. Söz ve yazarın sözleri route.params ile gelir (global değişken yok).
export default function DetayEkrani({ route, navigation }) {
  // yazarinSozleri gelmezse (ör. ileride Kaydedilenler'den açılınca) boş dizi olsun
  const { soz, yazarinSozleri = [] } = route.params;

  // Yazarın sözlerinden şu an gösterdiğimiz sözü çıkar
  const digerSozler = yazarinSozleri.filter((s) => s.id !== soz.id);

  return (
    <ScrollView contentContainerStyle={styles.kapsayici}>
      {/* Sözün tamamı (numberOfLines yok, kısaltılmaz) */}
      <Text style={styles.soz}>“{soz.quote}”</Text>
      <Text style={styles.yazar}>— {soz.author}</Text>

      <Text style={styles.baslik}>Yazarın diğer sözleri</Text>

      {digerSozler.length === 0 ? (
        <Text style={styles.bos}>Listede bu yazarın başka sözü yok.</Text>
      ) : (
        digerSozler.map((diger) => (
          <Pressable
            key={diger.id}
            style={styles.digerSatir}
            // push: aynı Detay ekranının yeni bir kopyasını üstte açar
            onPress={() =>
              navigation.push('Detay', { soz: diger, yazarinSozleri })
            }
          >
            <Text style={styles.digerSoz}>{diger.quote}</Text>
          </Pressable>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kapsayici: { padding: 20 },
  soz: { fontSize: 22, lineHeight: 32, marginTop: 10 },
  yazar: { fontSize: 16, color: 'gray', textAlign: 'right', marginTop: 12 },
  baslik: { fontSize: 18, fontWeight: 'bold', marginTop: 32, marginBottom: 12 },
  bos: { color: 'gray' },
  digerSatir: { backgroundColor: 'white', padding: 14, borderRadius: 10, marginBottom: 10 },
  digerSoz: { fontSize: 15 },
});