// Minhas Solicitações (tela 5)
// Mostra os pedidos que estão no Context: os que já vinham no app
// e os que o usuário fez na tela de Detalhes. Dá pra cancelar os que estão aguardando.
import React, { ComponentProps } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TabScreenProps } from '../navigation/types';
import { useAdoption } from '../context/AdoptionContext';
import { AdoptionRequest, AdoptionStatus, Pet } from '../types';
import { colors, radius, shadow } from '../theme/colors';
import { formatDate } from '../utils/format';
import PetImage from '../components/PetImage';
import SexIcon from '../components/SexIcon';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

// Texto, ícone e cor de cada status. Com o Record, se eu criar um status novo e esquecer dele aqui, o TypeScript avisa
const STATUS_CONFIG: Record<AdoptionStatus, { label: string; icon: IoniconName; color: string; background: string }> = {
  aguardando: {
    label: 'Aguardando contato do protetor',
    icon: 'time-outline',
    color: colors.warning,
    background: colors.warningSoft,
  },
  entrevista: {
    label: 'Entrevista agendada (WhatsApp)',
    icon: 'calendar-outline',
    color: colors.success,
    background: colors.successSoft,
  },
};

interface RequestCardProps {
  request: AdoptionRequest;
  pet: Pet;
  onCancel: () => void;
  onOpenChat: () => void;
  onOpenPet: () => void;
}

// O card de cada pedido
function RequestCard({ request, pet, onCancel, onOpenChat, onOpenPet }: RequestCardProps) {
  const status = STATUS_CONFIG[request.status];

  return (
    <View style={styles.card}>
      <Pressable style={styles.cardTop} onPress={onOpenPet} accessibilityLabel={`Ver detalhes de ${pet.name}`}>
        <PetImage source={pet.image} style={styles.thumb} iconSize={28} />
        <View style={styles.cardInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.petName}>{pet.name}</Text>
            <SexIcon sex={pet.sex} size={15} />
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="calendar-outline" size={13} color={colors.primary} />
            <Text style={styles.meta}>Solicitado em {formatDate(request.requestedAt)}</Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="person-outline" size={13} color={colors.primary} />
            <Text style={styles.meta}>{pet.protector}</Text>
          </View>
        </View>
      </Pressable>

      <View style={styles.divider} />

      <View style={[styles.statusBadge, { backgroundColor: status.background }]}>
        <Ionicons name={status.icon} size={13} color={status.color} />
        <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
      </View>

      {/* se já tem entrevista, mostra "Abrir conversa"; se ainda está aguardando, deixa cancelar */}
      {request.status === 'entrevista' ? (
        <Pressable style={({ pressed }) => [styles.chatButton, pressed && { opacity: 0.8 }]} onPress={onOpenChat}>
          <Ionicons name="logo-whatsapp" size={16} color={colors.tealDark} />
          <Text style={styles.chatText}>Abrir conversa</Text>
        </Pressable>
      ) : (
        <Pressable style={({ pressed }) => [styles.cancelButton, pressed && { backgroundColor: '#FDECEC' }]} onPress={onCancel}>
          <Ionicons name="close" size={16} color={colors.text} />
          <Text style={styles.cancelText}>Cancelar solicitação</Text>
        </Pressable>
      )}
    </View>
  );
}

export default function MyRequestsScreen({ navigation }: TabScreenProps<'Solicitacoes'>) {
  const insets = useSafeAreaInsets();
  const { requests, getPetById, cancelRequest } = useAdoption();

  // Antes de cancelar, pergunta se a pessoa tem certeza
  const confirmCancel = (request: AdoptionRequest, pet: Pet) => {
    Alert.alert('Cancelar solicitação', `Deseja mesmo cancelar o pedido de adoção de ${pet.name}?`, [
      { text: 'Manter', style: 'cancel' },
      {
        text: 'Cancelar pedido',
        style: 'destructive',
        onPress: () => {
          cancelRequest(request.id);
          Alert.alert('Solicitação cancelada', `O pedido para ${pet.name} foi cancelado.`);
        },
      },
    ]);
  };

  const openChat = (pet: Pet) => {
    Alert.alert(
      `Conversa com ${pet.protector}`,
      `Sua entrevista para adotar ${pet.name} está agendada. A conversa acontece pelo WhatsApp do protetor (simulação do protótipo acadêmico).`,
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Solicitações</Text>
        <Text style={styles.subtitle}>Acompanhe seus pedidos de adoção</Text>
      </View>

      <FlatList
        data={requests}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          // o pedido só tem o petId, então busco o resto dos dados do pet aqui
          const pet = getPetById(item.petId);
          if (!pet) return null;
          return (
            <RequestCard
              request={item}
              pet={pet}
              onCancel={() => confirmCancel(item, pet)}
              onOpenChat={() => openChat(pet)}
              onOpenPet={() => navigation.navigate('PetDetails', { petId: pet.id })}
            />
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="document-text-outline" size={36} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>Nenhuma solicitação ainda</Text>
            <Text style={styles.emptyText}>Encontre um pet e toque em "Tenho Interesse em Adotar".</Text>
            <Pressable style={styles.emptyButton} onPress={() => navigation.navigate('Explorar')}>
              <Text style={styles.emptyButtonText}>Explorar pets</Text>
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
  header: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 4,
  },
  list: {
    padding: 20,
    paddingTop: 12,
    flexGrow: 1,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 14,
    marginBottom: 16,
    ...shadow,
  },
  cardTop: {
    flexDirection: 'row',
  },
  thumb: {
    width: 76,
    height: 76,
    borderRadius: radius.md,
  },
  cardInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  petName: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  meta: {
    fontSize: 12,
    color: colors.textMuted,
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 14,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    height: 44,
    marginTop: 12,
  },
  cancelText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
    marginLeft: 6,
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealSoft,
    borderRadius: radius.sm,
    height: 44,
    marginTop: 12,
  },
  chatText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.tealDark,
    marginLeft: 6,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  emptyIcon: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
    marginTop: 16,
  },
  emptyText: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 6,
  },
  emptyButton: {
    marginTop: 18,
    backgroundColor: colors.primary,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: radius.sm,
  },
  emptyButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
