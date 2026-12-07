import { useState, useEffect } from 'react';
import { Text, FlatList, Pressable, StyleSheet } from 'react-native';

// Konu kartındaki varyant a adresi: Sözler 1–30
const API_ADRESI = 'https://dummyjson.com/quotes?limit=30&skip=0';

export default function ListeEkrani({ navigation }) {
  // Sözleri tutan state. Başta boş bir dizi.
  const [sozler, setSozler] = useState([]);

  // Ekran ilk açıldığında bir kere çalışır ([] sayesinde)
  useEffect(() => {
    sozleriGetir();
  }, []);

  // API'den veriyi çeker ve state'e yazar
  async function sozleriGetir() {
    const cevap = await fetch(API_ADRESI); // isteği at, cevabı bekle
    const veri = await cevap.json();       // cevabı JSON'dan nesneye çevir
    setSozler(veri.quotes);                // sözler "quotes" dizisinde
  }

  // Listedeki her satırın nasıl görüneceği
  function satiriCiz({ item }) {
    return (
      <Pressable
        style={styles.satir}
        // Satıra dokununca Detay açılır, söz parametre olarak gider
        onPress={() => navigation.navigate('Detay', { soz: item })}
      >
        {/* numberOfLines={2}: söz en fazla 2 satır, fazlası "…" ile kısalır */}
        <Text style={styles.soz} numberOfLines={2}>
          {item.quote}
        </Text>
        <Text style={styles.yazar}>{item.author}</Text>
      </Pressable>
    );
  }

  return (
    <FlatList
      data={sozler}                                   // gösterilecek dizi
      keyExtractor={(item) => item.id.toString()}     // her satırın benzersiz anahtarı
      renderItem={satiriCiz}                          // her satırı çizen fonksiyon
      contentContainerStyle={styles.liste}
    />
  );
}

const styles = StyleSheet.create({
  liste: { padding: 12 },
  satir: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  soz: { fontSize: 16, marginBottom: 6 },
  yazar: { fontSize: 14, color: 'gray', textAlign: 'right' },
});