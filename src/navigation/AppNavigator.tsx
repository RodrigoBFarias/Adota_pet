// Aqui estão todas as telas e como elas se conectam:
//
//   Pilha
//   - Login
//   - Main (as abas de baixo)
//       - Inicio (Dashboard)
//       - Explorar
//       - Solicitacoes (Minhas Solicitações)
//   - PetDetails
//
// Deixei os Detalhes fora das abas porque no layout essa tela ocupa
// a tela toda, sem a barra de baixo.
import React from 'react';
import { DefaultTheme, NavigationContainer, Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RootStackParamList, TabParamList } from './types';
import BottomTabBar from './BottomTabBar';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ExploreScreen from '../screens/ExploreScreen';
import PetDetailsScreen from '../screens/PetDetailsScreen';
import MyRequestsScreen from '../screens/MyRequestsScreen';
import { colors } from '../theme/colors';

// Os dois navegadores, já com as rotas tipadas
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Só pra navegação usar o mesmo fundo creme do app
const theme: Theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.background, primary: colors.primary },
};

// As 3 abas, usando a barra de baixo que eu fiz (BottomTabBar)
function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }} tabBar={(props) => <BottomTabBar {...props} />}>
      <Tab.Screen name="Inicio" component={DashboardScreen} />
      <Tab.Screen name="Explorar" component={ExploreScreen} />
      <Tab.Screen name="Solicitacoes" component={MyRequestsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer theme={theme}>
      {/* começa no Login; headerShown false tira o cabeçalho padrão, já que cada tela tem o seu */}
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="PetDetails" component={PetDetailsScreen} options={{ animation: 'slide_from_right' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
