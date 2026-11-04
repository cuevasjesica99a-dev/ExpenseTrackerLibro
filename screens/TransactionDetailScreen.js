import { View, Text, StyleSheet } from 'react-native';

export default function TransactionDetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transaction Detail</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
});