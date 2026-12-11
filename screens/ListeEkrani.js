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
  const [sozler, setSozler] = useState([]);              // API'den gelen asıl veri
  const [yukleniyor, setYukleniyor] = useState(true);    // veri geliyor mu?
  const [hata, setHata] = useState(null);                // hata mesajı (yoksa null)
  const [arama, setArama] = useState('');                // arama kutusundaki metin
  const [secilenYazar, setSecilenYazar] = useState(null); // dokunulan yazar (yoksa null)
  const [gununSozu, setGununSozu] = useState(null);      // rastgele seçilen söz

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

      // Günün sözü: 0 ile (söz sayısı - 1) arasında rastgele bir sıra seç
      const rastgeleSira = Math.floor(Math.random() * veri.quotes.length);
      setGununSozu(veri.quotes[rastgeleSira]);
    } catch (e) {
      setHata('Sözler yüklenemedi. İnternet bağlantını kontrol et.');
    } finally {
      setYukleniyor(false);
    }
  }

  // Detay'a git: sözü ve yazarın tüm sözlerini parametre olarak gönder
  function detayaGit(soz) {
    navigation.navigate('Detay', {
      soz: soz,
      yazarinSozleri: sozler.filter((s) => s.author === soz.author),
    });
  }

  // Süzme: hem arama hem de seçilen yazar şartını sağlayanlar görünür
  const aranan = arama.toLowerCase();
  const gorunenSozler = sozler.filter((soz) => {
    const aramaUyuyor =
      soz.quote.toLowerCase().includes(aranan) ||
      soz.author.toLowerCase().includes(aranan);
    const yazarUyuyor = secilenYazar === null || soz.author === secilenYazar;
    return aramaUyuyor && yazarUyuyor;
  });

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

  // Listenin en üstünde duran "Günün sözü" kartı (dokununca Detay açılır)
  const gununSozuKarti = gununSozu ? (
    <Pressable style={styles.kart} onPress={() => detayaGit(gununSozu)}>
      <Text style={styles.kartBaslik}>✨ Günün sözü</Text>
      <Text style={styles.kartSoz}>“{gununSozu.quote}”</Text>
      <Text style={styles.kartYazar}>— {gununSozu.author}</Text>
    </Pressable>
  ) : null;

  function satiriCiz({ item }) {
    return (
      <Pressable style={styles.satir} onPress={() => detayaGit(item)}>
        <Text style={styles.soz} numberOfLines={2}>
          {item.quote}
        </Text>
        {/* Yazar adına dokununca liste o yazara göre süzülür */}
        <Pressable onPress={() => setSecilenYazar(item.author)} hitSlop={8}>
          <Text style={styles.yazar}>{item.author}</Text>
        </Pressable>
      </Pressable>
    );
  }

  return (
    <View style={styles.ekran}>
      <TextInput
        style={styles.aramaKutusu}
        placeholder="Söz ya da yazar ara…"
        value={arama}
        onChangeText={setArama}
        autoCorrect={false}
      />

      {/* Bir yazar seçiliyse hangisi olduğunu ve "Tümünü göster" düğmesini göster */}
      {secilenYazar !== null && (
        <View style={styles.yazarCubugu}>
          <Text style={styles.yazarCubuguYazi}>Yazar: {secilenYazar}</Text>
          <Button title="Tümünü göster" onPress={() => setSecilenYazar(null)} />
        </View>
      )}

      <FlatList
        data={gorunenSozler}
        keyExtractor={(item) => item.id.toString()}
        renderItem={satiriCiz}
        ListHeaderComponent={gununSozuKarti}   // kart listeyle birlikte kayar
        contentContainerStyle={styles.liste}
        keyboardShouldPersistTaps="handled"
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
  yazarCubugu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 12,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: '#e3eefc',
    borderRadius: 10,
  },
  yazarCubuguYazi: { fontSize: 15, fontWeight: 'bold', flexShrink: 1 },
  kart: { backgroundColor: '#2f5d8a', padding: 16, borderRadius: 12, marginBottom: 14 },
  kartBaslik: { color: '#ffd76a', fontWeight: 'bold', marginBottom: 8 },
  kartSoz: { color: 'white', fontSize: 17, lineHeight: 24 },
  kartYazar: { color: '#cfe0f2', textAlign: 'right', marginTop: 8 },
  ortala: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  bilgi: { marginTop: 10, color: 'gray' },
  hataYazisi: { color: 'red', fontSize: 16, textAlign: 'center', marginBottom: 12 },
  liste: { padding: 12 },
  satir: { backgroundColor: 'white', padding: 14, borderRadius: 10, marginBottom: 10 },
  soz: { fontSize: 16, marginBottom: 6 },
  yazar: { fontSize: 14, color: '#1e6fd9', textAlign: 'right' }, // mavi: dokunulabilir olduğu belli olsun
});