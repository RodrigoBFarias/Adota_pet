import React, { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow } from '../theme/colors';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

interface ChipProps {
  label: string;
  icon?: IoniconName;
  active: boolean;
  onPress: () => void;
  size?: 'md' | 'lg';
}

export default function Chip({ label, icon, active, onPress, size = 'md' }: ChipProps) {
  const isLarge = size === 'lg';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.chip,
        isLarge && styles.chipLarge,
        active ? styles.active : styles.inactive,
        pressed && { opacity: 0.8 },
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={isLarge ? 18 : 15}
          color={active ? '#FFFFFF' : colors.primary}
          style={styles.icon}
        />
      )}
      <Text style={[styles.label, isLarge && styles.labelLarge, active && styles.labelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.md,
    marginRight: 10,
  },
  chipLarge: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  active: {
    backgroundColor: colors.teal,
    ...shadow,
    shadowColor: colors.teal,
  },
  inactive: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  icon: {
    marginRight: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  labelLarge: {
    fontSize: 14,
  },
  labelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
