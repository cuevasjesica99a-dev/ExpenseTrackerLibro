import { View, Text, Button, StyleSheet } from 'react-native';

export default function TransactionScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transactions</Text>
      <Button
        title="Ver detalle"
        onPress={() => navigation.navigate('TransactionDetail')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 },
  title: { fontSize: 24, fontWeight: 'bold' },
});