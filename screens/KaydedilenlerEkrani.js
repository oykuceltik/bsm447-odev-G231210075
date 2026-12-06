import { View, Text, StyleSheet } from 'react-native';

// Kaydedilenler ekranı. 7. adımda AsyncStorage ile dolduracağız.
export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.kapsayici}>
      <Text>Kaydedilenler ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});