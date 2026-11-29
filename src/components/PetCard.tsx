import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Pet } from '../types';
import { colors, radius, shadow } from '../theme/colors';
import { formatAge } from '../utils/format';
import PetImage from './PetImage';
import SexIcon from './SexIcon';
import FavoriteButton from './FavoriteButton';

// Card de pet que eu reaproveito no Dashboard e no Explorar.
// Recebe o pet e o que fazer quando tocar nele (abrir os Detalhes).
interface PetCardProps {
  pet: Pet;
  onPress: () => void;
  // compact é o do Dashboard, grid é o do Explorar (com o botão "Ver detalhes")
  variant: 'compact' | 'grid';
}

export default function PetCard({ pet, onPress, variant }: PetCardProps) {
  const isGrid = variant === 'grid';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, isGrid ? styles.cardGrid : styles.cardCompact, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Ver detalhes de ${pet.name}`}
    >
      <View>
        <PetImage source={pet.image} style={styles.image} />
        <View style={styles.favorite}>
          <FavoriteButton petId={pet.id} size={26} />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>
            {pet.name}
          </Text>
          <SexIcon sex={pet.sex} />
        </View>

        {isGrid ? (
          <>
            <Text style={styles.meta} numberOfLines={1}>
              {formatAge(pet.ageMonths)} • {pet.size}
            </Text>
            <View style={styles.detailsButton}>
              <Text style={styles.detailsText}>Ver detalhes</Text>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.meta}>{formatAge(pet.ageMonths)}</Text>
            <View style={styles.sizeBadge}>
              <Ionicons name="resize" size={11} color={colors.tealDark} />
              <Text style={styles.sizeText}>Porte {pet.size}</Text>
            </View>
          </>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 8,
    ...shadow,
  },
  cardCompact: {
    width: 150,
    marginRight: 14,
  },
  cardGrid: {
    flex: 1,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: radius.md,
  },
  favorite: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  body: {
    paddingHorizontal: 4,
    paddingTop: 10,
    paddingBottom: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    flex: 1,
    marginRight: 6,
  },
  meta: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
  },
  sizeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.tealSoft,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 10,
  },
  sizeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.tealDark,
    marginLeft: 4,
  },
  detailsButton: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    paddingVertical: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  detailsText: {
    color: colors.primaryDark,
    fontWeight: '700',
    fontSize: 12,
  },
});
