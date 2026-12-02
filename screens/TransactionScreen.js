import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';

export default function TransactionScreen({ navigation }) {
  const { expenses } = useExpenses(); // lee los gastos del Context

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={expenses}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={<Text style={styles.empty}>Todavía no hay movimientos.</Text>}
      renderItem={({ item }) => (
        <Pressable
          style={styles.row}
          onPress={() => navigation.navigate('TransactionDetail', { id: item.id })}
        >
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>{item.category} · {item.date}</Text>
          </View>
          <Text style={[styles.amount, item.type === 'Ingreso' ? styles.income : styles.expense]}>
            {item.type === 'Ingreso' ? '+' : '-'} Gs. {item.amount}
          </Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
  empty: { textAlign: 'center', marginTop: 40, color: '#666', fontSize: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  meta: { fontSize: 13, color: '#666', marginTop: 2 },
  amount: { fontSize: 15, fontWeight: 'bold' },
  income: { color: '#15803d' },
  expense: { color: '#c62828' },
});