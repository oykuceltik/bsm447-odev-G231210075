import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  Button,
  StyleSheet,
} from 'react-native';

// Konu kartındaki varyant a adresi: Sözler 1–30
const API_ADRESI = 'https://dummyjson.com/quotes?limit=30&skip=0';

export default function ListeEkrani({ navigation }) {
  const [sozler, setSozler] = useState([]);           // API'den gelen asıl veri
  const [yukleniyor, setYukleniyor] = useState(true); // veri geliyor mu?
  const [hata, setHata] = useState(null);             // hata mesajı (yoksa null)
  const [arama, setArama] = useState('');             // arama kutusundaki metin

  useEffect(() => {
    sozleriGetir();
  }, []);

  async function sozleriGetir() {
    setYukleniyor(true);
    setHata(null);
    try {
      const cevap = await fetch(API_ADRESI);
      if (!cevap.ok) {
        throw new Error('Sunucu hatası: ' + cevap.status);
      }
      const veri = await cevap.json();
      setSozler(veri.quotes);
    } catch (e) {
      setHata('Sözler yüklenemedi. İnternet bağlantını kontrol et.');
    } finally {
      setYukleniyor(false);
    }
  }

  // Arama: büyük/küçük harfe duyarsız, söz metninde ve yazarda arar.
  // Asıl veri (sozler) değişmez; filter yeni bir dizi döndürür.
  const aranan = arama.toLowerCase();
  const gorunenSozler = sozler.filter(
    (soz) =>
      soz.quote.toLowerCase().includes(aranan) ||
      soz.author.toLowerCase().includes(aranan)
  );

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" />
        <Text style={styles.bilgi}>Yükleniyor…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.ortala}>
        <Text style={styles.hataYazisi}>{hata}</Text>
        <Button title="Tekrar dene" onPress={sozleriGetir} />
      </View>
    );
  }

  function satiriCiz({ item }) {
    return (
      <Pressable
        style={styles.satir}
        onPress={() =>
  navigation.navigate('Detay', {
    soz: item,
    // Bu yazarın listedeki tüm sözleri (asıl veriden, aramadan bağımsız)
    yazarinSozleri: sozler.filter((s) => s.author === item.author),
  })
}
      >
        <Text style={styles.soz} numberOfLines={2}>
          {item.quote}
        </Text>
        <Text style={styles.yazar}>{item.author}</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.ekran}>
      {/* Arama kutusu: her harf yazıldığında arama state'i güncellenir */}
      <TextInput
        style={styles.aramaKutusu}
        placeholder="Söz ya da yazar ara…"
        value={arama}
        onChangeText={setArama}
        autoCorrect={false}
      />
      <FlatList
        data={gorunenSozler}                          // süzülmüş liste
        keyExtractor={(item) => item.id.toString()}
        renderItem={satiriCiz}
        contentContainerStyle={styles.liste}
        keyboardShouldPersistTaps="handled"           // klavye açıkken de satıra dokunulabilsin
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1 },
  aramaKutusu: {
    backgroundColor: 'white',
    margin: 12,
    marginBottom: 0,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  ortala: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  bilgi: { marginTop: 10, color: 'gray' },
  hataYazisi: { color: 'red', fontSize: 16, textAlign: 'center', marginBottom: 12 },
  liste: { padding: 12 },
  satir: { backgroundColor: 'white', padding: 14, borderRadius: 10, marginBottom: 10 },
  soz: { fontSize: 16, marginBottom: 6 },
  yazar: { fontSize: 14, color: 'gray', textAlign: 'right' },
});