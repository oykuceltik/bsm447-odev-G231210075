import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  Button,
  StyleSheet,
} from 'react-native';

// Konu kartındaki varyant a adresi: Sözler 1–30
const API_ADRESI = 'https://dummyjson.com/quotes?limit=30&skip=0';

export default function ListeEkrani({ navigation }) {
  const [sozler, setSozler] = useState([]);         // API'den gelen sözler
  const [yukleniyor, setYukleniyor] = useState(true); // veri geliyor mu?
  const [hata, setHata] = useState(null);           // hata mesajı (yoksa null)

  // Ekran ilk açıldığında bir kere çalışır
  useEffect(() => {
    sozleriGetir();
  }, []);

  // API'den veriyi çeker. "Tekrar dene" düğmesi de bu fonksiyonu çağırır.
  async function sozleriGetir() {
    setYukleniyor(true); // göstergeyi aç
    setHata(null);       // önceki hatayı temizle
    try {
      const cevap = await fetch(API_ADRESI);
      // Sunucu cevap verdi ama hata döndürdüyse (ör. 404) bunu da hata say
      if (!cevap.ok) {
        throw new Error('Sunucu hatası: ' + cevap.status);
      }
      const veri = await cevap.json();
      setSozler(veri.quotes);
    } catch (e) {
      // İnternet yoksa ya da sunucu hata verdiyse buraya düşer
      setHata('Sözler yüklenemedi. İnternet bağlantını kontrol et.');
    } finally {
      // Başarılı da olsa hatalı da olsa en sonda göstergeyi kapat
      setYukleniyor(false);
    }
  }

  // 1. durum: veri geliyor
  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" />
        <Text style={styles.bilgi}>Yükleniyor…</Text>
      </View>
    );
  }

  // 2. durum: hata oluştu
  if (hata) {
    return (
      <View style={styles.ortala}>
        <Text style={styles.hataYazisi}>{hata}</Text>
        <Button title="Tekrar dene" onPress={sozleriGetir} />
      </View>
    );
  }

  // Listedeki her satırın görünümü
  function satiriCiz({ item }) {
    return (
      <Pressable
        style={styles.satir}
        onPress={() => navigation.navigate('Detay', { soz: item })}
      >
        <Text style={styles.soz} numberOfLines={2}>
          {item.quote}
        </Text>
        <Text style={styles.yazar}>{item.author}</Text>
      </Pressable>
    );
  }

  // 3. durum: veri geldi, listeyi göster
  return (
    <FlatList
      data={sozler}
      keyExtractor={(item) => item.id.toString()}
      renderItem={satiriCiz}
      contentContainerStyle={styles.liste}
    />
  );
}

const styles = StyleSheet.create({
  ortala: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  bilgi: { marginTop: 10, color: 'gray' },
  hataYazisi: { color: 'red', fontSize: 16, textAlign: 'center', marginBottom: 12 },
  liste: { padding: 12 },
  satir: { backgroundColor: 'white', padding: 14, borderRadius: 10, marginBottom: 10 },
  soz: { fontSize: 16, marginBottom: 6 },
  yazar: { fontSize: 14, color: 'gray', textAlign: 'right' },
});