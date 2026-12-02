import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import AppLayout from './components/AppLayout';

import HomeScreen from './screens/HomeScreen';
import AddAssetsScreen from './screens/AddAssetsScreen';
import TransactionScreen from './screens/TransactionScreen';
import StatsScreen from './screens/StatsScreen';
import TransactionDetailScreen from './screens/TransactionDetailScreen';
import { ExpenseProvider } from './context/ExpenseContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    text: 'rgba(80, 3, 136, 1)',
    primary: '#C0C0C0',
    background: '#1ABC9C',
  },
};

// Envuelve cada pantalla con el degradado
function withAppLayout(Component) {
  return function Wrapper(props) {
    return (
      <AppLayout>
        <Component {...props} />
      </AppLayout>
    );
  };
}

const HomeScreenWithLayout = withAppLayout(HomeScreen);
const AddAssetsScreenWithLayout = withAppLayout(AddAssetsScreen);
const TransactionScreenWithLayout = withAppLayout(TransactionScreen);
const StatsScreenWithLayout = withAppLayout(StatsScreen);
const TransactionDetailScreenWithLayout = withAppLayout(TransactionDetailScreen);

// Elige el ícono de cada pestaña
function getTabIcon(routeName, focused) {
  if (routeName === 'Home') return focused ? 'home' : 'home-outline';
  if (routeName === 'Stats') return focused ? 'bar-chart' : 'bar-chart-outline';
  if (routeName === 'Add Assets') return focused ? 'add-circle' : 'add-circle-outline';
  if (routeName === 'Transaction') return focused ? 'wallet' : 'wallet-outline';
  return 'ellipse-outline';
}

function TransactionStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Transactions" component={TransactionScreenWithLayout} options={{ title: 'Movimientos' }} />
      <Stack.Screen name="TransactionDetail" component={TransactionDetailScreenWithLayout} options={{ title: 'Detalle' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <ExpenseProvider>
      <NavigationContainer theme={MyTheme}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: '#5F9EA0',
            tabBarInactiveTintColor: '#5F9EA0',
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons name={getTabIcon(route.name, focused)} size={size || 24} color={color} />
            ),
          })}
        >
          <Tab.Screen name="Home" component={HomeScreenWithLayout} options={{ title: 'Inicio' }} />
          <Tab.Screen name="Add Assets" component={AddAssetsScreenWithLayout} options={{ title: 'Agregar' }} />
          <Tab.Screen name="Transaction" component={TransactionStack} options={{ title: 'Movimientos' }} />
          <Tab.Screen name="Stats" component={StatsScreenWithLayout} options={{ title: 'Estadísticas' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </ExpenseProvider>
  );
}