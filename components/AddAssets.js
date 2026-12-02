import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet, Text, View, TextInput, Button,
  FlatList, TouchableOpacity, Image,
} from 'react-native';
import React, { useState, useRef } from 'react';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useExpenses } from '../context/ExpenseContext';

export default function AddAssets() {
  const { expenses, addExpense, deleteExpense } = useExpenses();

  // Estado del formulario
  const [type, setType] = useState('Gasto');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  // Estado de la cámara (nuevo)
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [receiptUri, setReceiptUri] = useState(null);
  const cameraRef = useRef(null);

  // Pide permiso solo cuando se toca "Adjuntar comprobante"
  const handleAttachReceipt = async () => {
    if (!permission?.granted) {
      const { granted } = await requestPermission();
      if (!granted) {
        alert('Camera permission is required to Adjuntar comprobantes.');
        return;
      }
    }
    setShowCamera(true);
  };

  // Saca la foto y vuelve al formulario
  const handleCapture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      setReceiptUri(photo.uri);
      setShowCamera(false);
    }
  };

  const handleAddExpense = () => {
    if (!name || !amount || !category || !date) return;
    addExpense({ type, name, amount, category, date, receiptUri });
    setName('');
    setAmount('');
    setCategory('');
    setDate('');
    setReceiptUri(null); // limpia la foto después de guardar
  };

  // Si la cámara está activa, se muestra en lugar del formulario
  if (showCamera) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView style={styles.cameraView} ref={cameraRef} />
        <View style={styles.cameraControls}>
          <TouchableOpacity style={styles.captureBtn} onPress={handleCapture}>
            <Text style={styles.captureBtnText}>📸 Tomar foto</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowCamera(false)}>
            <Text style={styles.cancelBtnText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Botones Expense / Income */}
      <View style={styles.typeRow}>
        {['Gasto', 'Ingreso'].map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.typeBtn, type === t && styles.typeBtnActive]}
            onPress={() => setType(t)}
          >
            <Text style={[styles.typeBtnText, type === t && styles.typeBtnTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.title}>Nuevo {type}</Text>

      {/* Formulario */}
      <View style={styles.box}>
        <TextInput style={styles.input} placeholder="Descripción" value={name} onChangeText={setName} />
        <TextInput
          style={styles.input}
          placeholder="Monto (Gs.)"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <View style={styles.categoryRow}>
          {['Comida', 'Transporte', 'Combustible', 'Servicios', 'Sueldo', 'Otros'].map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryBtn, category === cat && styles.categoryBtnActive]}
              onPress={() => setCategory(cat)}
            >
              <Text style={[styles.categoryBtnText, category === cat && styles.categoryBtnTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={styles.input}
          placeholder="Fecha (AAAA-MM-DD)"
          value={date}
          onChangeText={setDate}
        />

        {/* Botón para adjuntar comprobante (nuevo) */}
        <TouchableOpacity style={styles.receiptBtn} onPress={handleAttachReceipt}>
          <Text style={styles.receiptBtnText}>
            {receiptUri ? '☑ Comprobante adjunto' : '📎 Adjuntar comprobante'}
          </Text>
        </TouchableOpacity>

        {/* Vista previa de la foto (nuevo) */}
        {receiptUri && (
          <Image source={{ uri: receiptUri }} style={styles.receiptThumbnail} resizeMode="cover" />
        )}

        <Button title={`Guardar ${type}`} onPress={handleAddExpense} />
      </View>

      {/* Lista */}
      <Text style={styles.title}>Movimientos</Text>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.expenseItem}>
            <View style={styles.expenseInfo}>
              <Text>
                {item.type} | {item.name} | Gs. {item.amount} | {item.category}
              </Text>
            </View>
            {item.receiptUri && (
              <Image source={{ uri: item.receiptUri }} style={styles.listThumbnail} resizeMode="cover" />
            )}
            <TouchableOpacity onPress={() => deleteExpense(item.id)}>
              <Text style={styles.deleteBtn}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text>Todavía no hay movimientos.</Text>}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 20 },
  box: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  title: { fontSize: 22, fontWeight: 'bold', marginVertical: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    width: '100%',
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    width: '100%',
  },
  deleteBtn: { color: 'red', marginLeft: 10 },
  typeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  typeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f6f6f6',
    marginHorizontal: 4,
  },
  typeBtnActive: { backgroundColor: '#964B00', borderColor: '#007AFF' },
  typeBtnText: { color: '#222', fontWeight: '500', fontSize: 15 },
  typeBtnTextActive: { color: '#fff' },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 12,
    gap: 8,
  },
  categoryBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f6f6f6',
    marginBottom: 6,
  },
  categoryBtnActive: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
  categoryBtnText: { color: '#222', fontWeight: '500', fontSize: 15 },
  categoryBtnTextActive: { color: '#fff' },

  // Estilos nuevos de la cámara
  cameraContainer: { flex: 1 },
  cameraView: { flex: 1 },
  cameraControls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 12,
  },
  captureBtn: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  captureBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  cancelBtn: {
    backgroundColor: '#FF3B30',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  cancelBtnText: { color: '#fff', fontSize: 14 },
  receiptBtn: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  receiptBtnText: { color: '#007AFF', fontWeight: '500' },
  receiptThumbnail: { width: '100%', height: 120, borderRadius: 8, marginBottom: 10 },
  expenseInfo: { flex: 1 },
  listThumbnail: { width: 48, height: 48, borderRadius: 6, marginLeft: 8 },
});