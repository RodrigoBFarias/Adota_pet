import { Pet } from '../types';

export function formatAge(ageMonths: number): string {
  if (ageMonths < 12) {
    return ageMonths === 1 ? '1 mês' : `${ageMonths} meses`;
  }
  const years = Math.floor(ageMonths / 12);
  return years === 1 ? '1 ano' : `${years} anos`;
}

// Transforma "2026-11-17" em "17/11/2026"
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return `${day}/${month}/${year}`;
}

export function todayISO(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

export function isPuppy(pet: Pet): boolean {
  return pet.ageMonths < 12;
}

export function healthLabel(pet: Pet): string {
  if (pet.castrated && pet.vaccinated) return 'Castrado e Vacinado';
  if (pet.castrated) return 'Castrado';
  if (pet.vaccinated) return 'Vacinado';
  return 'Em avaliação';
}

const ACCENTS: Record<string, string> = {
  á: 'a', à: 'a', â: 'a', ã: 'a', ä: 'a',
  é: 'e', ê: 'e', è: 'e',
  í: 'i', î: 'i',
  ó: 'o', ô: 'o', õ: 'o', ö: 'o',
  ú: 'u', ü: 'u',
  ç: 'c',
};

// Deixa o texto em minúsculo e sem acento, assim "joao" encontra "João" na busca
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .split('')
    .map((ch) => ACCENTS[ch] ?? ch)
    .join('')
    .trim();
}
