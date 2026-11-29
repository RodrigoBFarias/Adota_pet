// Esse é o primeiro arquivo que o Expo abre.
// Ele não mostra nenhuma tela sozinho, só "envolve" o app com o que todas as telas precisam:
// - SafeAreaProvider: pra nada ficar escondido atrás do notch ou da barra de gestos
// - AuthProvider: as contas cadastradas e quem está logado
// - AdoptionProvider: o nosso Context, onde ficam as solicitações e os favoritos
// - AppNavigator: onde estão as 5 telas e a navegação entre elas
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { AdoptionProvider } from './src/context/AdoptionContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AdoptionProvider>
          {/* deixa a hora e a bateria escuras, já que o fundo do app é claro */}
          <StatusBar style="dark" />
          <AppNavigator />
        </AdoptionProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
