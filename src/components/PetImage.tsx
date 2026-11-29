import React, { useState } from 'react';
import { Image, ImageSourcePropType, ImageStyle, StyleProp, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PetPhoto } from '../types';
import { colors } from '../theme/colors';

interface PetImageProps {
  // link ou require(...)
  source: PetPhoto;
  style?: StyleProp<ImageStyle>;
  iconSize?: number;
}

// Mostra a foto do pet, seja de um link ou da pasta assets.
// Se a foto não carregar (sem internet ou link quebrado), aparece uma patinha no lugar.
export default function PetImage({ source, style, iconSize = 40 }: PetImageProps) {
  const [failed, setFailed] = useState<boolean>(false);

  const isEmptyUrl = typeof source === 'string' && source.trim() === '';

  if (failed || isEmptyUrl) {
    return (
      <View style={[styles.fallback, style as StyleProp<ImageStyle>]}>
        <Ionicons name="paw" size={iconSize} color={colors.primary} />
      </View>
    );
  }

  const imageSource: ImageSourcePropType = typeof source === 'string' ? { uri: source } : source;

  return (
    <Image
      source={imageSource}
      style={[styles.image, style]}
      resizeMode="cover"
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: colors.primarySoft,
  },
  fallback: {
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
