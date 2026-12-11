import { useState, useEffect } from 'react';
import { ScrollView, Text, Pressable, Button, StyleSheet } from 'react-native';
import { kaydedilenleriGetir, sozuKaydet, sozuCikar } from '../depo';

// Detay ekranı. Söz ve yazarın sözleri route.params ile gelir (global değişken yok).
export default function DetayEkrani({ route, navigation }) {
  const { soz, yazarinSozleri = [] } = route.params;
  const digerSozler = yazarinSozleri.filter((s) => s.id !== soz.id);

  // Bu söz kaydedilmiş mi?
  const [kayitli, setKayitli] = useState(false);

  // Ekran açılınca bu sözün kayıtlı olup olmadığını kontrol et
  useEffect(() => {
    kaydedilenleriGetir().then((liste) => {
      setKayitli(liste.some((s) => s.id === soz.id));
    });
  }, [soz.id]);

  // Düğmeye basınca: kayıtlıysa çıkar, değilse kaydet
  async function kaydetVeyaCikar() {
    if (kayitli) {
      await sozuCikar(soz.id);
      setKayitli(false);
    } else {
      await sozuKaydet(soz);
      setKayitli(true);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.kapsayici}>
      <Text style={styles.soz}>“{soz.quote}”</Text>
      <Text style={styles.yazar}>— {soz.author}</Text>

      {/* Düğmenin yazısı kayıt durumuna göre değişir */}
      <Button
        title={kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        onPress={kaydetVeyaCikar}
      />

      <Text style={styles.baslik}>Yazarın diğer sözleri</Text>

      {digerSozler.length === 0 ? (
        <Text style={styles.bos}>Listede bu yazarın başka sözü yok.</Text>
      ) : (
        digerSozler.map((diger) => (
          <Pressable
            key={diger.id}
            style={styles.digerSatir}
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
  yazar: { fontSize: 16, color: 'gray', textAlign: 'right', marginTop: 12, marginBottom: 16 },
  baslik: { fontSize: 18, fontWeight: 'bold', marginTop: 32, marginBottom: 12 },
  bos: { color: 'gray' },
  digerSatir: { backgroundColor: 'white', padding: 14, borderRadius: 10, marginBottom: 10 },
  digerSoz: { fontSize: 15 },
});