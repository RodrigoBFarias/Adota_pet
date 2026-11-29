// Aqui eu defini o "formato" de cada dado do app.
// A vantagem do TypeScript é que, se eu errar o nome de um campo
// (tipo escrever pet.raca, que não existe), o editor já reclama antes de rodar.

// A foto pode ser um link (string) ou uma imagem da pasta assets (o require devolve um número)
export type PetPhoto = string | number;

// Esses tipos só aceitam os valores listados, nada além disso
export type Species = 'dog' | 'cat'; // cão ou gato
export type Sex = 'male' | 'female'; // macho ou fêmea
export type PetSize = 'Pequeno' | 'Médio' | 'Grande';

// Um pet do catálogo
export interface Pet {
  id: string; // é por esse id que a tela de Detalhes sabe qual pet mostrar
  name: string;
  species: Species;
  sex: Sex;
  ageMonths: number; // guardei em meses pra facilitar: menos de 12 é filhote
  size: PetSize;
  city: string;
  state: string;
  castrated: boolean;
  vaccinated: boolean;
  description: string; // o texto do "Sobre o pet"
  image: PetPhoto;
  protector: string; // quem resgatou: protetor independente ou ONG
  addedAt: string; // dia em que o pet entrou no app, serve pra montar os "Recém-chegados"
}

// Por enquanto um pedido pode estar só nesses dois status
export type AdoptionStatus = 'aguardando' | 'entrevista';

// Um pedido de adoção (é o que aparece em "Minhas Solicitações")
export interface AdoptionRequest {
  id: string;
  petId: string; // guardo só o id do pet, os outros dados eu busco pela lista de pets
  requestedAt: string;
  status: AdoptionStatus;
}

// O que acontece ao clicar em "Tenho Interesse": criou o pedido ou ele já existia
export type RequestResult = 'created' | 'duplicate';

// Quem está usando o app: quem quer adotar ou quem resgata os pets
export type UserRole = 'adotante' | 'protetor';

// Uma conta cadastrada no app
export interface User {
  name: string;
  city: string;
  email: string;
  // como é um projeto sem servidor, a senha fica na memória mesmo.
  // num app de verdade ela nunca seria guardada assim, e sim validada num backend
  password: string;
  role: UserRole;
}

// Dados que vêm do formulário de cadastro
export type NewUserData = User;

// Respostas possíveis ao tentar entrar ou cadastrar
export type LoginResult = 'ok' | 'not_found' | 'wrong_password';
export type RegisterResult = 'ok' | 'email_in_use';

// Categorias do Dashboard
export type DashboardCategory = 'all' | 'dog' | 'cat';

// Filtros da tela Explorar
export type ExploreFilter = 'all' | 'dog' | 'cat' | 'puppy' | 'female' | 'male';

// Ordenação da tela Explorar
export type SortOrder = 'recent' | 'name';
