import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Sex } from '../types';
import { colors } from '../theme/colors';

interface SexIconProps {
  sex: Sex;
  size?: number;
}

export default function SexIcon({ sex, size = 16 }: SexIconProps) {
  return (
    <Ionicons
      name={sex === 'male' ? 'male' : 'female'}
      size={size}
      color={sex === 'male' ? colors.male : colors.female}
      accessibilityLabel={sex === 'male' ? 'Macho' : 'Fêmea'}
    />
  );
}
