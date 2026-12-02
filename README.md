# Mis Finanzas - Control de Gastos

Aplicación móvil hecha con React Native y Expo para registrar gastos e ingresos y llevar el control del dinero personal.

## Funcionalidades
- Registro de gastos e ingresos con descripción, monto, categoría y fecha.
- Foto del comprobante con la cámara del teléfono (el permiso se pide solo al usarla).
- Lista de movimientos y detalle de cada uno.
- Saldo disponible, total de ingresos y total de gastos en la pantalla de inicio.
- Persistencia: los movimientos se guardan en el teléfono con AsyncStorage.

## Tecnologías
React Native, Expo, JavaScript, React Navigation (tabs y stack), Context API, AsyncStorage, expo-camera, expo-linear-gradient y @expo/vector-icons.

## Instalación y ejecución
```bash
npm install
npx expo start
```
Presionar `a` para abrir en el emulador Android o escanear el QR con Expo Go.

## Estructura
- `App.js`: monta el proveedor de datos y la navegación.
- `screens/`: pantallas (Inicio, Agregar, Movimientos, Detalle, Estadísticas).
- `components/`: formulario de movimientos y fondo degradado.
- `context/`: estado compartido de los movimientos.
- `storage/`: lectura y escritura con AsyncStorage.

## Autora
Jessica Cuevas
CIT/KOICA - Facultad Politécnica - UNA.
