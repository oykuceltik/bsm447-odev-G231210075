import { View, Text, Button, StyleSheet } from 'react-native';

// Liste ekranı. Yarın buraya API'den gelen sözleri koyacağız.
export default function ListeEkrani({ navigation }) {
  return (
    <View style={styles.kapsayici}>
      <Text>Liste ekranı</Text>
      <Button
        title="Detayı dene"
        // Detay ekranını açar ve bir sözü parametre olarak gönderir
        onPress={() =>
          navigation.navigate('Detay', {
            soz: { id: 1, quote: 'Deneme sözü', author: 'Öykü' },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});