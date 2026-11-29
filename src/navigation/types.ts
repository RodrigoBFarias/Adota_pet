// Aqui eu digo pro TypeScript quais telas existem e o que cada uma recebe.
// Assim, se eu tentar abrir os Detalhes sem passar o petId, o editor já avisa o erro.
import { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

// As abas da barra de baixo (nenhuma precisa receber nada)
export type TabParamList = {
  Inicio: undefined; // Dashboard
  Explorar: undefined; // Listagem de pets
  Solicitacoes: undefined; // Minhas Solicitações
};

// A pilha principal: uma tela abre por cima da outra.
// Login -> Main (as abas) -> PetDetails (abre por cima das abas)
export type RootStackParamList = {
  Login: undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;
  PetDetails: { petId: string }; // precisa saber qual pet mostrar
};

// Tipos das props de cada tela (navigation e route)
export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type PetDetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'PetDetails'>;

// As telas das abas precisam navegar entre abas e também abrir os Detalhes,
// que estão na pilha. O CompositeScreenProps junta essas duas coisas.
export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;

// Isso faz o useNavigation() conhecer as rotas do app em qualquer lugar
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
