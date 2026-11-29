import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAdoption } from '../context/AdoptionContext';
import { colors } from '../theme/colors';

interface FavoriteButtonProps {
  petId: string;
  size?: number;
}

export default function FavoriteButton({ petId, size = 30 }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useAdoption();
  const active = isFavorite(petId);

  return (
    <Pressable
      onPress={() => toggleFavorite(petId)}
      hitSlop={8}
      accessibilityLabel={active ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      style={[
        styles.button,
        { width: size, height: size, borderRadius: size / 2 },
        active ? styles.active : styles.inactive,
      ]}
    >
      <Ionicons
        name={active ? 'heart' : 'heart-outline'}
        size={size * 0.55}
        color={active ? '#FFFFFF' : colors.primary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {
    backgroundColor: colors.primary,
  },
  inactive: {
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
});
