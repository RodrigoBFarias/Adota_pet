// Tela Explorar (tela 3)
// Dá pra buscar por nome ou cidade (ignorando acento e maiúscula),
// filtrar pelos chips e mudar a ordem. "Ver detalhes" abre o pet escolhido.
import React, { ComponentProps, useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TabScreenProps } from '../navigation/types';
import { useAdoption } from '../context/AdoptionContext';
import { ExploreFilter, Pet, SortOrder } from '../types';
import { colors, radius, shadow } from '../theme/colors';
import { isPuppy, normalize } from '../utils/format';
import Chip from '../components/Chip';
import PetCard from '../components/PetCard';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const FILTERS: { key: ExploreFilter; label: string; icon: IoniconName }[] = [
  { key: 'all', label: 'Todos', icon: 'apps-outline' },
  { key: 'dog', label: 'Cães', icon: 'paw-outline' },
  { key: 'cat', label: 'Gatos', icon: 'paw-outline' },
  { key: 'puppy', label: 'Filhotes', icon: 'happy-outline' },
  { key: 'female', label: 'Fêmeas', icon: 'female' },
  { key: 'male', label: 'Machos', icon: 'male' },
];

const SORT_LABEL: Record<SortOrder, string> = {
  recent: 'Mais recentes',
  name: 'Nome (A-Z)',
};

// Diz se o pet combina com o chip que está marcado
function matchesFilter(pet: Pet, filter: ExploreFilter): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'dog':
    case 'cat':
      return pet.species === filter;
    case 'puppy':
      return isPuppy(pet);
    case 'female':
    case 'male':
      return pet.sex === filter;
  }
}

export default function ExploreScreen({ navigation }: TabScreenProps<'Explorar'>) {
  const insets = useSafeAreaInsets();
  const { pets } = useAdoption();
  const [query, setQuery] = useState<string>(''); // o que foi digitado na busca
  const [filter, setFilter] = useState<ExploreFilter>('all'); // chip marcado
  const [sort, setSort] = useState<SortOrder>('recent');

  // A lista que aparece na tela. O useMemo só refaz o filtro quando a busca,
  // o chip ou a ordem mudam. O "X pets disponíveis" é o tamanho dessa lista.
  const results = useMemo<Pet[]>(() => {
    const q = normalize(query);
    const filtered = pets.filter((pet) => {
      const text = normalize(`${pet.name} ${pet.city} ${pet.state}`);
      return matchesFilter(pet, filter) && (q === '' || text.includes(q));
    });
    return filtered.sort((a, b) =>
      sort === 'recent' ? b.addedAt.localeCompare(a.addedAt) : a.name.localeCompare(b.name),
    );
  }, [pets, query, filter, sort]);

  const toggleSort = () => setSort((s) => (s === 'recent' ? 'name' : 'recent'));

  const clearAll = () => {
    setQuery('');
    setFilter('all');
    setSort('recent');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <View style={styles.padded}>
        <Text style={styles.title}>Explorar</Text>
        <Text style={styles.subtitle}>Encontre seu novo melhor amigo</Text>

        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar por nome ou cidade"
              placeholderTextColor={colors.textLight}
              value={query}
              onChangeText={setQuery}
              autoCorrect={false}
              returnKeyType="search"
            />
            {query.length > 0 && (
              <Pressable onPress={() => setQuery('')} hitSlop={10} accessibilityLabel="Limpar busca">
                <Ionicons name="close-circle" size={18} color={colors.textLight} />
              </Pressable>
            )}
          </View>
          <Pressable
            style={({ pressed }) => [styles.filterButton, pressed && { backgroundColor: colors.primaryDark }]}
            onPress={toggleSort}
            accessibilityLabel="Alternar ordenação"
          >
            <Ionicons name="options" size={22} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          keyboardShouldPersistTaps="handled"
        >
          {FILTERS.map((f) => (
            <Chip key={f.key} label={f.label} icon={f.icon} active={filter === f.key} onPress={() => setFilter(f.key)} />
          ))}
        </ScrollView>
      </View>

      <View style={[styles.padded, styles.countRow]}>
        <Text style={styles.count}>
          <Text style={styles.countStrong}>{results.length} {results.length === 1 ? 'pet' : 'pets'}</Text>{' '}
          {results.length === 1 ? 'disponível' : 'disponíveis'}
        </Text>
        <Pressable style={styles.sortButton} onPress={toggleSort} hitSlop={8}>
          <Text style={styles.sortText}>{SORT_LABEL[sort]}</Text>
          <Ionicons name="chevron-down" size={14} color={colors.textMuted} />
        </Pressable>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.grid}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            {/* abre os Detalhes levando o id do pet */}
            <PetCard pet={item} variant="grid" onPress={() => navigation.navigate('PetDetails', { petId: item.id })} />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="paw-outline" size={44} color={colors.primaryBorder} />
            <Text style={styles.emptyTitle}>Nenhum pet encontrado</Text>
            <Text style={styles.emptyText}>Tente outro nome, cidade ou filtro.</Text>
            <Pressable style={styles.emptyButton} onPress={clearAll}>
              <Text style={styles.emptyButtonText}>Limpar filtros</Text>
            </Pressable>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  padded: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 4,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    height: 52,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: colors.text,
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
    ...shadow,
    shadowOpacity: 0.3,
    shadowColor: colors.primary,
  },
  chips: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 10,
  },
  count: {
    fontSize: 14,
    color: colors.textMuted,
  },
  countStrong: {
    fontWeight: '800',
    color: colors.text,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortText: {
    fontSize: 13,
    color: colors.textMuted,
    marginRight: 4,
  },
  grid: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    flexGrow: 1,
  },
  column: {
    gap: 14,
  },
  cell: {
    flex: 1,
    marginBottom: 14,
    maxWidth: '50%',
  },
  empty: {
    alignItems: 'center',
    paddingTop: 48,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginTop: 12,
  },
  emptyText: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
  emptyButton: {
    marginTop: 16,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.sm,
  },
  emptyButtonText: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
});
