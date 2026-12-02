import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';

export default function TransactionDetailScreen({ route }) {
  const { id } = route.params; // el id que envió la lista
  const { expenses } = useExpenses();
  const item = expenses.find((e) => e.id === id); // busca ese movimiento

  if (!item) {
    return (
      <View style={styles.center}>
        <Text>El movimiento no existe.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.type}>{item.type}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.amount}>Gs. {item.amount}</Text>
        <Text style={styles.info}>Categoría: {item.category}</Text>
        <Text style={styles.info}>Fecha: {item.date}</Text>
        {item.receiptUri ? (
          <Image source={{ uri: item.receiptUri }} style={styles.receipt} resizeMode="contain" />
        ) : (
          <Text style={styles.noReceipt}>Sin comprobante adjunto</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 20 },
  type: { fontSize: 14, fontWeight: 'bold', color: '#666' },
  name: { fontSize: 24, fontWeight: 'bold', color: '#222', marginTop: 4 },
  amount: { fontSize: 26, fontWeight: 'bold', color: '#1e3a8a', marginVertical: 8 },
  info: { fontSize: 16, color: '#222', marginBottom: 4 },
  receipt: { width: '100%', height: 250, borderRadius: 10, marginTop: 12 },
  noReceipt: { color: '#666', marginTop: 12, fontStyle: 'italic' },
});