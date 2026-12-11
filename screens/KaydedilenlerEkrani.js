import { useState, useCallback } from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kaydedilenleriGetir } from '../depo';

export default function KaydedilenlerEkrani() {
  const [kayitlar, setKayitlar] = useState([]);

  // Sekme her açıldığında kayıtları yeniden oku
  useFocusEffect(
    useCallback(() => {
      kaydedilenleriGetir().then(setKayitlar);
    }, [])
  );

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.liste}
      renderItem={({ item }) => (
        <View style={styles.satir}>
          <Text style={styles.soz}>{item.quote}</Text>
          <Text style={styles.yazar}>{item.author}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  liste: { padding: 12 },
  satir: { backgroundColor: 'white', padding: 14, borderRadius: 10, marginBottom: 10 },
  soz: { fontSize: 16, marginBottom: 6 },
  yazar: { fontSize: 14, color: 'gray', textAlign: 'right' },
});