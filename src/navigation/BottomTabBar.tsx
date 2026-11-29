import React, { ComponentProps } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { CommonActions } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAdoption } from '../context/AdoptionContext';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';
import { TabParamList } from './types';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const TAB_CONFIG: Record<keyof TabParamList, { label: string; icon: IoniconName; iconActive: IoniconName }> = {
  Inicio: { label: 'Início', icon: 'home-outline', iconActive: 'home' },
  Explorar: { label: 'Explorar', icon: 'search-outline', iconActive: 'search' },
  Solicitacoes: { label: 'Minhas\nSolicitações', icon: 'document-text-outline', iconActive: 'document-text' },
};

// Fiz a barra de baixo na mão pra ficar igual ao layout:
// ícone laranja na aba ativa e o número de pedidos em "Minhas Solicitações".
// O "Perfil" não é uma tela (o projeto pede só 5): ele abre um alerta
// com os dados do usuário e a opção de sair, que volta pro Login.
export default function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets(); // pra barra não ficar por baixo dos gestos do celular
  const { requests } = useAdoption(); // pra mostrar quantos pedidos tem
  const { currentUser, logout } = useAuth();

  // "Sair" limpa o histórico de telas e volta pro Login
  const openProfile = () => {
    Alert.alert(
      `Perfil de ${currentUser?.name ?? ''}`,
      `${currentUser?.role === 'protetor' ? 'Protetor' : 'Adotante'} • ${currentUser?.city ?? ''}\n${currentUser?.email ?? ''}\n\n${requests.length} solicitação(ões) em andamento.`,
      [
        { text: 'Fechar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: () => {
            logout();
            navigation.getParent()?.dispatch(
              CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] }),
            );
          },
        },
      ],
    );
  };

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {/* um botão pra cada aba que está no AppNavigator */}
      {state.routes.map((route, index) => {
        const name = route.name as keyof TabParamList;
        const config = TAB_CONFIG[name];
        const focused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable key={route.key} onPress={onPress} style={styles.item} accessibilityRole="tab" accessibilityState={{ selected: focused }}>
            <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
              <Ionicons
                name={focused ? config.iconActive : config.icon}
                size={20}
                color={focused ? colors.primary : colors.textLight}
              />
              {/* a bolinha com o número de pedidos, muda sozinha quando o Context muda */}
              {name === 'Solicitacoes' && requests.length > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{requests.length}</Text>
                </View>
              )}
            </View>
            <Text style={[styles.label, focused && styles.labelActive]} numberOfLines={2}>
              {config.label}
            </Text>
          </Pressable>
        );
      })}

      <Pressable onPress={openProfile} style={styles.item} accessibilityRole="button">
        <View style={styles.iconWrap}>
          <Ionicons name="person-outline" size={20} color={colors.textLight} />
        </View>
        <Text style={styles.label}>Perfil</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -3 },
    elevation: 12,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  iconWrap: {
    width: 40,
    height: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: colors.primarySoft,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: 2,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  label: {
    fontSize: 10,
    color: colors.textLight,
    marginTop: 3,
    textAlign: 'center',
    lineHeight: 12,
  },
  labelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
});
