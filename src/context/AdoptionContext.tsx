// Esse arquivo resolve um problema: o pedido é criado na tela de Detalhes,
// mas quem mostra a lista é a tela "Minhas Solicitações".
// Pra as duas enxergarem o mesmo dado, usei o Context do React.
// Os dados ficam aqui e qualquer tela acessa com useAdoption().
// Quando algo muda, as telas que usam esse dado se atualizam sozinhas
// (é por isso que o número na aba de Solicitações muda na hora).
import React, { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { INITIAL_REQUESTS, PETS } from '../data/pets';
import { AdoptionRequest, Pet, RequestResult } from '../types';
import { todayISO } from '../utils/format';

// Tudo que as telas conseguem pegar do Context
interface AdoptionContextValue {
  pets: Pet[];
  requests: AdoptionRequest[];
  favorites: string[];
  getPetById: (id: string) => Pet | undefined;
  hasActiveRequest: (petId: string) => boolean;
  requestAdoption: (petId: string) => RequestResult;
  cancelRequest: (requestId: string) => void;
  toggleFavorite: (petId: string) => void;
  isFavorite: (petId: string) => boolean;
}

// Começa como undefined; quem preenche é o Provider logo abaixo
const AdoptionContext = createContext<AdoptionContextValue | undefined>(undefined);

interface AdoptionProviderProps {
  children: ReactNode;
}

// O Provider guarda os dados e entrega pras telas (ele está lá no App.tsx)
export function AdoptionProvider({ children }: AdoptionProviderProps) {
  // Lista de pedidos. Começa com o Thor e a Luna
  const [requests, setRequests] = useState<AdoptionRequest[]>(INITIAL_REQUESTS);
  // Ids dos pets que receberam coração
  const [favorites, setFavorites] = useState<string[]>(['luna']);

  // Acha um pet pelo id (a tela de Detalhes usa isso)
  const getPetById = useCallback((id: string) => PETS.find((p) => p.id === id), []);

  // Confere se o usuário já pediu esse pet, pra não pedir duas vezes
  const hasActiveRequest = useCallback(
    (petId: string) => requests.some((r) => r.petId === petId),
    [requests],
  );

  // Chamado quando o usuário clica em "Tenho Interesse em Adotar"
  const requestAdoption = useCallback(
    (petId: string): RequestResult => {
      // se já pediu esse pet antes, não cria outro
      if (requests.some((r) => r.petId === petId)) {
        return 'duplicate';
      }
      const newRequest: AdoptionRequest = {
        id: `req-${Date.now()}`, // usei a hora atual como id, assim nunca repete
        petId,
        requestedAt: todayISO(),
        status: 'aguardando', // todo pedido começa esperando o protetor entrar em contato
      };
      // coloco o novo no começo pra ele aparecer no topo da lista
      setRequests((prev) => [newRequest, ...prev]);
      return 'created';
    },
    [requests],
  );

  // Cancelar: o filter devolve a lista sem o pedido cancelado
  const cancelRequest = useCallback((requestId: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== requestId));
  }, []);

  // Se já é favorito, tira; se não é, adiciona
  const toggleFavorite = useCallback((petId: string) => {
    setFavorites((prev) =>
      prev.includes(petId) ? prev.filter((id) => id !== petId) : [...prev, petId],
    );
  }, []);

  const isFavorite = useCallback((petId: string) => favorites.includes(petId), [favorites]);

  // Junto tudo num objeto só. O useMemo evita recriar esse objeto à toa
  const value = useMemo<AdoptionContextValue>(
    () => ({
      pets: PETS,
      requests,
      favorites,
      getPetById,
      hasActiveRequest,
      requestAdoption,
      cancelRequest,
      toggleFavorite,
      isFavorite,
    }),
    [requests, favorites, getPetById, hasActiveRequest, requestAdoption, cancelRequest, toggleFavorite, isFavorite],
  );

  return <AdoptionContext.Provider value={value}>{children}</AdoptionContext.Provider>;
}

// É assim que as telas usam o Context, por exemplo:
// const { requests, cancelRequest } = useAdoption();
export function useAdoption(): AdoptionContextValue {
  const ctx = useContext(AdoptionContext);
  if (!ctx) {
    throw new Error('useAdoption deve ser usado dentro de <AdoptionProvider>');
  }
  return ctx;
}
