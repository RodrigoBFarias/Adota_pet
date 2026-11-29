// Detalhes do pet (tela 4)
// Recebe o id do pet pela navegação e mostra tudo sobre ele.
// O botão "Tenho Interesse em Adotar" salva o pedido no Context e mostra uma confirmação.
// Depois disso o botão muda pra "Solicitação enviada".
import React, { ComponentProps } from 'react';
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PetDetailsScreenProps } from '../navigation/types';
import { useAdoption } from '../context/AdoptionContext';
import { colors, radius, shadow } from '../theme/colors';
import { formatAge, healthLabel } from '../utils/format';
import PetImage from '../components/PetImage';
import SexIcon from '../components/SexIcon';
import FavoriteButton from '../components/FavoriteButton';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

interface InfoBadgeProps {
  icon: IoniconName;
  label: string;
  value: string;
  tint: string;
  background: string;
}

// Os quadradinhos coloridos de Idade, Tamanho e Saúde
function InfoBadge({ icon, label, value, tint, background }: InfoBadgeProps) {
  return (
    <View style={[styles.infoBadge, { backgroundColor: background }]}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={18} color={tint} />
      </View>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function PetDetailsScreen({ navigation, route }: PetDetailsScreenProps) {
  const insets = useSafeAreaInsets();
  const { getPetById, requestAdoption, hasActiveRequest } = useAdoption();
  // pega o id que veio da tela anterior e acha o pet
  const pet = getPetById(route.params.petId);

  // só por garantia: se não achar o pet, mostra um aviso em vez de travar o app
  if (!pet) {
    return (
      <View style={[styles.notFound, { paddingTop: insets.top + 40 }]}>
        <Ionicons name="sad-outline" size={48} color={colors.primary} />
        <Text style={styles.notFoundText}>Pet não encontrado.</Text>
        <Pressable style={styles.notFoundButton} onPress={() => navigation.goBack()}>
          <Text style={styles.notFoundButtonText}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  // se já pediu esse pet, o botão e o selo de status mudam
  const alreadyRequested = hasActiveRequest(pet.id);

  // a aba Solicitações fica dentro de "Main", por isso o screen
  const goToRequests = () => navigation.navigate('Main', { screen: 'Solicitacoes' });

  // Botão "Tenho Interesse em Adotar"
  const handleInterest = () => {
    // salva o pedido no Context
    const result = requestAdoption(pet.id);
    if (result === 'duplicate') {
      Alert.alert('Solicitação já enviada', `Você já demonstrou interesse em adotar ${pet.name}.`, [
        { text: 'OK', style: 'cancel' },
        { text: 'Ver solicitações', onPress: goToRequests },
      ]);
      return;
    }
    // deu certo, então avisa o usuário
    Alert.alert(
      'Solicitação enviada! 🐾',
      `Seu interesse em adotar ${pet.name} foi registrado. ${pet.protector} entrará em contato em breve.`,
      [
        { text: 'Continuar explorando', style: 'cancel' },
        { text: 'Ver minhas solicitações', onPress: goToRequests },
      ],
    );
  };

  // botão de compartilhar, usa o compartilhamento do próprio celular
  const handleShare = async () => {
    try {
      await Share.share({
        message: `Conheça ${pet.name}, ${formatAge(pet.ageMonths)}, disponível para adoção em ${pet.city} - ${pet.state} pelo AdotaPet! 🐾`,
      });
    } catch {
      Alert.alert('Ops', 'Não foi possível compartilhar agora.');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}>
        <View>
          <PetImage source={pet.image} style={styles.hero} iconSize={80} />
          <View style={[styles.topBar, { top: insets.top + 10 }]}>
            <Pressable style={styles.roundButton} onPress={() => navigation.goBack()} accessibilityLabel="Voltar">
              <Ionicons name="chevron-back" size={22} color={colors.text} />
            </Pressable>
            <View style={styles.topRight}>
              <Pressable style={styles.roundButton} onPress={handleShare} accessibilityLabel="Compartilhar">
                <Ionicons name="share-outline" size={20} color={colors.text} />
              </Pressable>
              <View style={styles.favWrap}>
                <FavoriteButton petId={pet.id} size={42} />
              </View>
            </View>
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.nameRow}>
            <View style={styles.nameLeft}>
              <Text style={styles.name}>{pet.name}</Text>
              <SexIcon sex={pet.sex} size={20} />
            </View>
            <View style={[styles.statusBadge, alreadyRequested && styles.statusBadgeRequested]}>
              <View style={[styles.statusDot, alreadyRequested && { backgroundColor: colors.warning }]} />
              <Text style={[styles.statusText, alreadyRequested && { color: colors.warning }]}>
                {alreadyRequested ? 'Solicitado' : 'Disponível'}
              </Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Ionicons name="location" size={15} color={colors.primary} />
            <Text style={styles.location}>
              {pet.city} - {pet.state}
            </Text>
          </View>

          <View style={styles.badges}>
            <InfoBadge icon="calendar" label="Idade" value={formatAge(pet.ageMonths)} tint={colors.primary} background={colors.primarySoft} />
            <InfoBadge icon="resize" label="Tamanho" value={`Porte ${pet.size}`} tint={colors.tealDark} background={colors.tealSoft} />
            <InfoBadge icon="shield-checkmark" label="Saúde" value={healthLabel(pet)} tint={colors.purple} background={colors.purpleSoft} />
          </View>

          <Text style={styles.sectionTitle}>Sobre o {pet.name}</Text>
          <Text style={styles.description}>{pet.description}</Text>

          <View style={styles.protectorCard}>
            <View style={styles.protectorIcon}>
              <Ionicons name="people" size={20} color={colors.tealDark} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.protectorLabel}>Responsável pelo resgate</Text>
              <Text style={styles.protectorName}>{pet.protector}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) }]}>
        <Pressable
          onPress={alreadyRequested ? goToRequests : handleInterest}
          style={({ pressed }) => [
            styles.cta,
            alreadyRequested && styles.ctaDone,
            pressed && { opacity: 0.9 },
          ]}
          accessibilityRole="button"
        >
          <Ionicons name={alreadyRequested ? 'checkmark-circle' : 'heart'} size={20} color="#FFFFFF" />
          <Text style={styles.ctaText}>
            {alreadyRequested ? 'Solicitação enviada • Ver status' : 'Tenho Interesse em Adotar'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    width: '100%',
    height: 380,
  },
  topBar: {
    position: 'absolute',
    left: 18,
    right: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topRight: {
    flexDirection: 'row',
  },
  roundButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favWrap: {
    marginLeft: 10,
  },
  sheet: {
    marginTop: -32,
    backgroundColor: colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 22,
    paddingTop: 26,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nameLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontSize: 30,
    fontWeight: '900',
    color: colors.text,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.successSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  statusBadgeRequested: {
    backgroundColor: colors.warningSoft,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.success,
    marginRight: 6,
  },
  statusText: {
    color: colors.success,
    fontWeight: '700',
    fontSize: 12,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  location: {
    marginLeft: 4,
    color: colors.textMuted,
    fontSize: 14,
  },
  badges: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  infoBadge: {
    flex: 1,
    alignItems: 'center',
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: 6,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 11,
    color: colors.textMuted,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginTop: 26,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.textMuted,
    marginTop: 8,
  },
  protectorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 14,
    marginTop: 20,
    ...shadow,
  },
  protectorIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  protectorLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  protectorName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginTop: 2,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: 'rgba(255,248,242,0.97)',
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    height: 58,
    borderRadius: radius.md,
    gap: 10,
    ...shadow,
    shadowOpacity: 0.35,
    shadowColor: colors.primary,
  },
  ctaDone: {
    backgroundColor: colors.teal,
    shadowColor: colors.teal,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  notFoundText: {
    fontSize: 16,
    color: colors.text,
    marginTop: 12,
  },
  notFoundButton: {
    marginTop: 16,
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: radius.sm,
  },
  notFoundButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
