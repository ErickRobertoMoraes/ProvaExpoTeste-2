import { useLocalSearchParams } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function DetailScreen() {
  const { cat } = useLocalSearchParams();
  const catData = JSON.parse(cat);

  return (
    <View style={styles.container}>
      <Image source={{ uri: catData.url }} style={styles.image} />
      <Text style={styles.info}>ID: {catData.id}</Text>
      <Text style={styles.info}>Largura: {catData.width}px</Text>
      <Text style={styles.info}>Altura: {catData.height}px</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 16 },
  image: { width: '100%', height: 300, borderRadius: 8, marginBottom: 20 },
  info: { fontSize: 16, marginBottom: 8 },
});
