
# AdotaPet 🐾

Aplicativo acadêmico desenvolvido para **Sistemas para Internet**, na disciplina de **Programação para Dispositivos Móveis / Projeto Extensionista IV** (UNIESP).

O AdotaPet apresenta um catálogo de cães e gatos para adoção e propõe aproximar pessoas interessadas em adotar de protetores independentes e pequenas ONGs. A ideia é facilitar a divulgação dos animais e organizar o primeiro contato entre adotantes e responsáveis.

> **Escopo desta versão:** protótipo para fins acadêmicos, com dados de demonstração e sem backend. Os perfis e organizações exibidos são fictícios; o app não intermedeia adoções reais nesta versão.

## Objetivos do projeto

- Explorar como uma experiência móvel pode tornar a busca por animais para adoção mais simples.
- Apresentar informações dos pets, como idade, localização, vacinação e castração.
- Demonstrar um fluxo de interesse em adoção e acompanhamento de solicitações.
- Servir como ponto de partida para uma solução que possa ser validada com protetores e adotantes da comunidade.

## Funcionalidades demonstradas

- Cadastro e login locais, com perfil de adotante ou protetor.
- Catálogo com categorias de cães e gatos.
- Busca por nome ou cidade, filtros por espécie, idade e sexo e ordenação por data ou nome.
- Tela de detalhes dos pets e ação para demonstrar interesse na adoção.
- Lista de solicitações com status e opção de cancelamento.
- Perfil do usuário e encerramento da sessão.

## Limites do protótipo

- Os pets e as solicitações iniciais são exemplos definidos no código; não representam anúncios confirmados de animais disponíveis.
- Contas, sessão, favoritos e solicitações ficam apenas em memória. Ao encerrar o app, alterações podem ser perdidas.
- A recuperação de senha é uma mensagem de demonstração; nenhum e-mail é enviado.
- A conversa pelo WhatsApp é simulada; não há integração com o aplicativo de mensagens.
- O cadastro de protetores está disponível, mas esta versão não oferece uma área para publicar pets ou administrar interessados.
- As fotos são carregadas de links externos e dependem de conexão com a internet.
- Não há autenticação segura, armazenamento persistente nem serviço de backend. Não use dados pessoais reais.

## Próximos passos

1. Conversar com protetores e potenciais adotantes da comunidade para validar as necessidades e o fluxo proposto.
2. Revisar os requisitos de segurança e privacidade antes de qualquer uso com dados reais.
3. Implementar persistência e um backend, associando solicitações e favoritos à conta correta.
4. Criar recursos para protetores cadastrarem animais e acompanharem pedidos.
5. Integrar contato real e validar a disponibilidade e as informações de cada animal.

Esses passos são possibilidades de evolução, não funcionalidades já entregues.

## Tecnologias

- Expo SDK 58
- React Native 0.88 e React 19
- TypeScript em modo strict
- React Navigation 7
- Context API para estado local

## Como executar no Expo Go

Requisitos: Node.js e o aplicativo Expo Go em um dispositivo móvel.

```bash
npm install
npx expo start
```

Escaneie o QR Code com o Expo Go (Android) ou com a câmera do iPhone (iOS). Computador e celular precisam estar na mesma rede Wi-Fi. Se a rede bloquear a conexão, tente:

```bash
npx expo start --tunnel
```

Se o Expo indicar versões incompatíveis, rode `npx expo install --fix`.

### Conta de demonstração

- E-mail: `rodrigo@uniesp.edu.br`
- Senha: `1234`

Essa conta e a senha são apenas para a apresentação do protótipo. A lista de contas de demonstração está em `src/context/AuthContext.tsx`.

## Roteiro de demonstração

1. **Login e cadastro:** tente entrar com um e-mail sem conta para ver a validação. Depois, use “Criar conta” para demonstrar os perfis de adotante e protetor. Também é possível entrar com a conta de demonstração acima.
2. **Dashboard:** alterne entre Todos, Cães e Gatos; abra “Saiba mais”, “Ver todos” e um card.
3. **Explorar:** busque “Cabedelo” ou “Thor”, experimente os filtros e alterne a ordenação.
4. **Detalhes:** abra a Mel e toque em “Tenho Interesse em Adotar”.
5. **Solicitações:** mostre o pedido criado, o indicador da aba e a opção de cancelamento. Os pedidos iniciais de Thor e Luna também são dados de demonstração.
6. **Perfil:** mostre o resumo da conta e a opção “Sair”.

## Estrutura do projeto

```text
App.tsx                         Providers e navegação
src/
  types/index.ts                Tipos de pet, usuário e solicitação
  data/pets.ts                  Catálogo e solicitações de demonstração
  context/AuthContext.tsx        Cadastro e sessão em memória
  context/AdoptionContext.tsx    Solicitações e favoritos em memória
  navigation/                   Stack, abas e barra inferior
  screens/                      Telas do aplicativo
  components/                   Componentes reutilizados
  theme/colors.ts                Paleta de cores e sombras
  utils/format.ts                Formatação e normalização da busca
```
