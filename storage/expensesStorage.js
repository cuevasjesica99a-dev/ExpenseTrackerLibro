import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@misfinanzas/movimientos';

// Lee los movimientos guardados en el teléfono
export async function loadExpenses() {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json !== null ? JSON.parse(json) : [];
}

// Guarda la lista completa de movimientos en el teléfono
export async function saveExpenses(expenses) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}