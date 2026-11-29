// Dashboard, a aba Início (tela 2)
// Tem a saudação, o banner laranja, os botões Todos/Cães/Gatos
// e a lista de recém-chegados. Tocar num pet abre os Detalhes.
import React, { useMemo, useState } from 'react';
import { Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TabScreenProps } from '../navigation/types';
import { useAdoption } from '../context/AdoptionContext';
import { useAuth } from '../context/AuthContext';
import { BANNER_IMAGE } from '../data/pets';
import { DashboardCategory, Pet } from '../types';
import { colors, radius, shadow } from '../theme/colors';
import Chip from '../components/Chip';
import PetCard from '../components/PetCard';
import PetImage from '../components/PetImage';

const CATEGORIES: { key: DashboardCategory; label: string; icon: 'paw' | 'paw-outline' }[] = [
  { key: 'all', label: 'Todos', icon: 'paw' },
  { key: 'dog', label: 'Cães', icon: 'paw-outline' },
  { key: 'cat', label: 'Gatos', icon: 'paw-outline' },
];

export default function DashboardScreen({ navigation }: TabScreenProps<'Inicio'>) {
  const insets = useSafeAreaInsets();
  const { pets } = useAdoption();
  const { currentUser } = useAuth();
  // pego só o primeiro nome pra saudação ficar curtinha ("Olá, Rodrigo!")
  const firstName = currentUser?.name.split(' ')[0] ?? 'visitante';
  const [category, setCategory] = useState<DashboardCategory>('all'); // qual categoria está marcada

  // Recém-chegados: ordena do mais novo pro mais antigo, filtra pela
  // categoria e pega só os 6 primeiros. Refaz a conta quando a categoria muda.
  const newArrivals = useMemo<Pet[]>(() => {
    const sorted = [...pets].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    const filtered = category === 'all' ? sorted : sorted.filter((p) => p.species === category);
    return filtered.slice(0, 6);
  }, [pets, category]);

  // abre os Detalhes levando o id do pet que foi tocado
  const openPet = (petId: string) => navigation.navigate('PetDetails', { petId });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{firstName.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.headerText}>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={12} color={colors.primary} />
            <Text style={styles.location}>{currentUser?.city ?? ''}</Text>
          </View>
          <Text style={styles.greeting}>Olá, {firstName}! 👋</Text>
        </View>
        <Pressable
          style={styles.bell}
          onPress={() => Alert.alert('Notificações', 'A ONG Patinhas agendou uma entrevista para a adoção da Luna.')}
          accessibilityLabel="Notificações"
        >
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
          <View style={styles.bellDot} />
        </Pressable>
      </View>

      {/* Banner de destaque */}
      <View style={styles.banner}>
        <View style={styles.bannerCircle} />
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>Ajude um pet resgatado a encontrar um lar</Text>
          <Pressable
            style={({ pressed }) => [styles.bannerButton, pressed && { opacity: 0.85 }]}
            onPress={() =>
              Alert.alert(
                'Adoção responsável',
                'O AdotaPet conecta protetores independentes e pequenas ONGs a adotantes. Explore os pets disponíveis e registre seu interesse!',
                [
                  { text: 'Fechar', style: 'cancel' },
                  { text: 'Explorar pets', onPress: () => navigation.navigate('Explorar') },
                ],
              )
            }
          >
            <Text style={styles.bannerButtonText}>Saiba mais</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.primary} />
          </Pressable>
        </View>
        <PetImage source={BANNER_IMAGE} style={styles.bannerImage} iconSize={48} />
      </View>

      {/* Categorias */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
        {CATEGORIES.map((c) => (
          <Chip
            key={c.key}
            label={c.label}
            icon={c.icon}
            size="lg"
            active={category === c.key}
            onPress={() => setCategory(c.key)}
          />
        ))}
      </ScrollView>

      {/* Recém-chegados */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recém-chegados</Text>
        <Pressable onPress={() => navigation.navigate('Explorar')} hitSlop={8}>
          <Text style={styles.seeAll}>Ver todos</Text>
        </Pressable>
      </View>

      <FlatList
        data={newArrivals}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <PetCard pet={item} variant="compact" onPress={() => openPet(item.id)} />}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum pet nesta categoria.</Text>}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    borderWidth: 2,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primaryDark,
  },
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  location: {
    fontSize: 12,
    color: colors.textMuted,
    marginLeft: 3,
  },
  greeting: {
    fontSize: 21,
    fontWeight: '800',
    color: colors.text,
    marginTop: 2,
  },
  bell: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.primary,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  banner: {
    marginHorizontal: 20,
    marginTop: 22,
    height: 160,
    borderRadius: radius.xl,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    overflow: 'hidden',
    ...shadow,
    shadowOpacity: 0.3,
    shadowColor: colors.primary,
  },
  bannerCircle: {
    position: 'absolute',
    right: -40,
    top: -30,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  bannerContent: {
    flex: 1,
    padding: 18,
    justifyContent: 'space-between',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 23,
  },
  bannerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  bannerButtonText: {
    color: colors.primary,
    fontWeight: '800',
    fontSize: 13,
    marginRight: 6,
  },
  bannerImage: {
    width: 130,
    height: '100%',
    backgroundColor: 'transparent',
  },
  categories: {
    paddingHorizontal: 20,
    paddingTop: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 26,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  seeAll: {
    color: colors.tealDark,
    fontWeight: '600',
    fontSize: 13,
  },
  list: {
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  empty: {
    color: colors.textMuted,
    fontSize: 14,
  },
});
