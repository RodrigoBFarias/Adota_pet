// Como o projeto não tem backend, os dados ficam escritos aqui mesmo.
// Num app de verdade isso viria de uma API ou de um banco de dados.
//
// Pra trocar a foto de um pet, é só mudar o campo "image":
//   foto da pasta assets -> image: require('../../assets/pets/thor.jpg'),
//   link da internet     -> image: 'https://site.com/foto.jpg',
import { AdoptionRequest, Pet, PetPhoto } from '../types';

// Só pra não repetir o link inteiro do Unsplash em cada pet
const img = (id: string): string =>
  `https://images.unsplash.com/${id}?w=800&q=80&auto=format&fit=crop`;

// Foto que aparece no banner laranja do Dashboard
export const BANNER_IMAGE: PetPhoto = img('photo-1561037404-61cd46aa615b');

// Os pets disponíveis para adoção
export const PETS: Pet[] = [
  {
    id: 'thor',
    name: 'Thor',
    species: 'dog',
    sex: 'male',
    ageMonths: 24,
    size: 'Médio',
    city: 'João Pessoa / Cabedelo',
    state: 'PB',
    castrated: true,
    vaccinated: true,
    description:
      'Thor é um cão dócil, brincalhão e muito carinhoso. Foi resgatado das ruas de Cabedelo por uma protetora independente e hoje está pronto para um lar com quintal e muito amor. Convive bem com crianças e outros cães.',
    image: img('photo-1587300003388-59208cc962cb'),
    protector: 'Protetora Carla',
    addedAt: '2026-11-20',
  },
  {
    id: 'luna',
    name: 'Luna',
    species: 'cat',
    sex: 'female',
    ageMonths: 24,
    size: 'Médio',
    city: 'João Pessoa',
    state: 'PB',
    castrated: true,
    vaccinated: true,
    description:
      'Luna é uma gata tranquila e observadora. Adora janelas ensolaradas e um colo no fim da tarde. Já usa caixinha de areia e se adapta bem a apartamentos telados.',
    image: img('photo-1514888286974-6c03e2ca1dba'),
    protector: 'ONG Patinhas',
    addedAt: '2026-11-19',
  },
  {
    id: 'mel',
    name: 'Mel',
    species: 'dog',
    sex: 'female',
    ageMonths: 6,
    size: 'Pequeno',
    city: 'Bayeux',
    state: 'PB',
    castrated: false,
    vaccinated: true,
    description:
      'Mel é uma filhote cheia de energia e curiosidade. Aprende rápido, ama brinquedos de morder e vai precisar de passeios diários. A castração está prevista e será custeada pela protetora.',
    image: img('photo-1552053831-71594a27632d'),
    protector: 'Protetor Marcos',
    addedAt: '2026-11-18',
  },
  {
    id: 'bob',
    name: 'Bob',
    species: 'dog',
    sex: 'male',
    ageMonths: 6,
    size: 'Pequeno',
    city: 'Santa Rita',
    state: 'PB',
    castrated: false,
    vaccinated: true,
    description:
      'Bob foi encontrado ainda bebê em uma feira livre. Hoje é um filhote saudável, sociável e muito apegado às pessoas. Ideal para famílias que tenham tempo para brincar.',
    image: img('photo-1543466835-00a7907e9de1'),
    protector: 'ONG Patinhas',
    addedAt: '2026-11-16',
  },
  {
    id: 'nina',
    name: 'Nina',
    species: 'cat',
    sex: 'female',
    ageMonths: 4,
    size: 'Pequeno',
    city: 'Cabedelo',
    state: 'PB',
    castrated: false,
    vaccinated: true,
    description:
      'Nina é uma gatinha brincalhona resgatada com seus irmãos. Já está desmamada, vermifugada e com a primeira dose da vacina. Procura um lar paciente e com telas de proteção.',
    image: img('photo-1574158622682-e40e69881006'),
    protector: 'Protetora Carla',
    addedAt: '2026-11-14',
  },
  {
    id: 'pipoca',
    name: 'Pipoca',
    species: 'dog',
    sex: 'male',
    ageMonths: 48,
    size: 'Médio',
    city: 'João Pessoa',
    state: 'PB',
    castrated: true,
    vaccinated: true,
    description:
      'Pipoca é um cão adulto, calmo e companheiro. Gosta de deitar perto das pessoas e anda muito bem na guia. Perfeito para quem busca um amigo tranquilo.',
    image: img('photo-1583511655857-d19b40a7a54e'),
    protector: 'Protetor Marcos',
    addedAt: '2026-11-10',
  },
  {
    id: 'fred',
    name: 'Fred',
    species: 'cat',
    sex: 'male',
    ageMonths: 36,
    size: 'Médio',
    city: 'Conde',
    state: 'PB',
    castrated: true,
    vaccinated: true,
    description:
      'Fred é um gato laranja extrovertido que adora conversar com miados. Convive bem com outros gatos e é muito carinhoso depois que pega confiança.',
    image: img('photo-1495360010541-f48722b34f7d'),
    protector: 'ONG Patinhas',
    addedAt: '2026-11-08',
  },
  {
    id: 'amora',
    name: 'Amora',
    species: 'dog',
    sex: 'female',
    ageMonths: 18,
    size: 'Médio',
    city: 'Cabedelo',
    state: 'PB',
    castrated: true,
    vaccinated: false,
    description:
      'Amora é uma cadela meiga e um pouco tímida no início. Depois que confia, é só alegria e lambeijos. A vacinação está sendo finalizada pela protetora.',
    image: img('photo-1517849845537-4d257902454a'),
    protector: 'Protetora Carla',
    addedAt: '2026-11-05',
  },
];

// Pedidos que já aparecem quando o app abre, pra tela não começar vazia.
// Os novos (do botão "Tenho Interesse em Adotar") são adicionados lá no Context.
export const INITIAL_REQUESTS: AdoptionRequest[] = [
  { id: 'req-1', petId: 'thor', requestedAt: '2026-11-17', status: 'aguardando' },
  { id: 'req-2', petId: 'luna', requestedAt: '2026-11-10', status: 'entrevista' },
];
