import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useExpenses } from '../context/ExpenseContext';

// Convierte 1500000 en "Gs. 1.500.000"
function formatGs(value) {
  const number = Math.round(Number(value) || 0);
  const sign = number < 0 ? '-' : '';
  return `${sign}Gs. ${String(Math.abs(number)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

export default function HomeScreen() {
  const { expenses, loaded } = useExpenses();

  // Suma los montos de un tipo (Ingreso o Gasto)
  const total = (type) =>
    expenses
      .filter((item) => item.type === type)
      .reduce((sum, item) => sum + Number(item.amount), 0);

  const income = total('Ingreso');
  const expense = total('Gasto');
  const balance = income - expense;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="wallet" size={56} color="#1e3a8a" />
        <Text style={styles.title}>Mis Finanzas</Text>
        <Text style={styles.subtitle}>Control de Gastos</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Saldo disponible</Text>
        {loaded ? (
          <Text style={[styles.balance, balance < 0 && styles.negative]}>{formatGs(balance)}</Text>
        ) : (
          <ActivityIndicator style={styles.loader} />
        )}

        <View style={styles.row}>
          <View style={styles.box}>
            <Text style={styles.boxLabel}>Ingresos</Text>
            <Text style={[styles.boxValue, styles.income]}>{formatGs(income)}</Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.boxLabel}>Gastos</Text>
            <Text style={[styles.boxValue, styles.negative]}>{formatGs(expense)}</Text>
          </View>
        </View>

        <Text style={styles.count}>{expenses.length} movimientos registrados</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 20 },
  header: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 30, fontWeight: 'bold', color: '#1e3a8a', marginTop: 6 },
  subtitle: { fontSize: 18, color: '#333' },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 18 },
  label: { fontSize: 15, color: '#666' },
  balance: { fontSize: 32, fontWeight: 'bold', color: '#1e3a8a', marginVertical: 6 },
  loader: { marginVertical: 12 },
  row: { flexDirection: 'row', gap: 10, marginTop: 8 },
  box: { flex: 1, backgroundColor: '#f5f7fb', borderRadius: 10, padding: 10 },
  boxLabel: { fontSize: 13, color: '#666' },
  boxValue: { fontSize: 15, fontWeight: 'bold', marginTop: 2 },
  income: { color: '#15803d' },
  negative: { color: '#c62828' },
  count: { marginTop: 12, color: '#666', textAlign: 'center' },
});