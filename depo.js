import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage'da kayıtların durduğu anahtarın adı
const ANAHTAR = 'kaydedilenSozler';

// Kaydedilen sözleri okur. Hiç kayıt yoksa boş dizi döndürür.
export async function kaydedilenleriGetir() {
  const metin = await AsyncStorage.getItem(ANAHTAR); // kayıtlar metin olarak durur
  return metin ? JSON.parse(metin) : [];             // metni diziye çevir
}

// Sözü kaydeder (zaten kayıtlıysa iki kere eklemez)
export async function sozuKaydet(soz) {
  const liste = await kaydedilenleriGetir();
  if (!liste.some((s) => s.id === soz.id)) {
    liste.push(soz);
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste)); // diziyi metne çevirip yaz
  }
}

// Verilen id'deki sözü kayıtlardan çıkarır
export async function sozuCikar(id) {
  const liste = await kaydedilenleriGetir();
  const yeniListe = liste.filter((s) => s.id !== id);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
}