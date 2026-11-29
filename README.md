# AdotaPet 🐾

App acadêmico (UNIESP – Sistemas para Internet · Programação para Dispositivos Móveis / Projeto Extensionista IV).
Catálogo de adoção responsável que conecta adotantes a pets de protetores independentes e pequenas ONGs.

**Stack:** Expo SDK 58 · React Native · TypeScript (strict) · React Navigation 7 · Context API (dados mockados, sem backend).

## Como rodar no Expo Go

```bash
npm install
npx expo start
```

Escaneie o QR Code com o app **Expo Go** (Android: dentro do Expo Go; iOS: câmera do iPhone).
Celular e computador precisam estar na mesma rede Wi-Fi. Se a rede bloquear, use `npx expo start --tunnel`.

> Se o Expo avisar sobre versões incompatíveis, rode `npx expo install --fix`.

### Recriar do zero (opcional)

```bash
npx create-expo-app@latest adotapet --template blank-typescript
cd adotapet
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context @expo/vector-icons
# copie App.tsx e a pasta src/ deste projeto
npx expo start
```

## Fotos dos pets

As fotos ficam no campo `image` de cada pet em `src/data/pets.ts` (e o banner em `BANNER_IMAGE`).

- **Foto local (recomendado, funciona sem internet):** salve o arquivo em `assets/pets/` e use
  `image: require('../../assets/pets/thor.jpg'),`
- **Link da internet:** `image: 'https://site.com/foto.jpg',` (o link precisa abrir direto a imagem).

Se uma imagem falhar, o app mostra uma patinha no lugar.

## Roteiro de demonstração

1. **Login e cadastro:** tente entrar com um e-mail sem conta (o app avisa) → "Criar conta como Adotante ou Protetor" → preencha o cadastro → entre com o e-mail e a senha criados. Também existe uma conta de teste: `rodrigo@uniesp.edu.br` / `1234` (dá pra remover em `src/context/AuthContext.tsx`).
2. **Dashboard:** troque Todos/Cães/Gatos, toque em "Saiba mais", "Ver todos" e em um card.
3. **Explorar:** busque "Cabedelo" ou "Thor", use os chips (Filhotes, Fêmeas...), alterne a ordenação.
4. **Detalhes:** abra a Mel → "Tenho Interesse em Adotar" → confirmação → "Ver minhas solicitações".
5. **Minhas Solicitações:** o novo pedido aparece no topo e o badge da aba aumenta; cancele um pedido.
6. **Perfil** (aba): mostra o resumo do usuário e permite "Sair" (volta ao Login).

## Estrutura

```
App.tsx                      Providers + navegação
src/
  types/index.ts             Pet, AdoptionRequest, filtros
  data/pets.ts               Pets e solicitações mockados
  context/AdoptionContext.tsx  Estado global (solicitações e favoritos)
  navigation/                Stack + Tabs tipados, barra inferior customizada
  screens/                   Login, Dashboard, Explore, PetDetails, MyRequests
  components/                PetCard, PetImage (com fallback), Chip, SexIcon, FavoriteButton
  theme/colors.ts            Paleta e sombras
  utils/format.ts            Idade, datas, busca sem acento
```
