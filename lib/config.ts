// lib/config.ts
// Curated content configuration for homepage sections
// Satellite: Oraciones para la ansiedad

/* =========================
   START HERE (Onboarding)
========================= */

export const START_HERE_SLUGS = [
  'oraciones-para-la-ansiedad',
  'oracion-para-calmar-la-ansiedad',
  'oracion-para-la-ansiedad-nocturna',
  'oracion-para-soltar-preocupaciones',
  'oracion-para-la-mente-inquieta',
  'oracion-para-tranquilizar-el-corazon',
];

/* =========================
   FEATURED CONTENT
========================= */

export const FEATURED_SLUGS = [
  'oracion-para-ataques-de-ansiedad',
  'oracion-para-la-angustia',
  'oracion-para-dejar-el-miedo',
  'oracion-para-la-ansiedad-antes-de-dormir',
  'oracion-para-respirar-y-confiar-en-dios',
  'oracion-corta-para-la-ansiedad',
];

/* =========================
   PRIMARY CTA
========================= */

export const PRIMARY_PRAYER_SLUG = 'oraciones-para-la-ansiedad';

/* =========================
   QUICK ACTIONS
========================= */

export interface QuickAction {
  id: string;
  label: string;
  icon: 'anxiety' | 'trust' | 'protection' | 'gratitude';
  slug: string;
}

export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'ansiedad',
    label: 'Ansiedad',
    icon: 'anxiety',
    slug: 'oracion-para-la-ansiedad',
  },
  {
    id: 'calma',
    label: 'Calma',
    icon: 'trust',
    slug: 'oracion-para-calmar-la-ansiedad',
  },
  {
    id: 'miedo',
    label: 'Miedo',
    icon: 'anxiety',
    slug: 'oracion-para-dejar-el-miedo',
  },
  {
    id: 'noche',
    label: 'Noche',
    icon: 'protection',
    slug: 'oracion-para-la-ansiedad-nocturna',
  },
  {
    id: 'paz',
    label: 'Paz interior',
    icon: 'gratitude',
    slug: 'oracion-para-sentir-paz-interior',
  },
];

/* =========================
   DAILY VERSES
========================= */

export const DAILY_VERSES = [
  {
    text: 'En paz me acuesto y me duermo, porque solo tú, Señor, me haces vivir confiado.',
    reference: 'Salmo 4:8',
  },
  {
    text: 'Confía en el Señor de todo corazón y no te apoyes en tu propia inteligencia.',
    reference: 'Proverbios 3:5',
  },
  {
    text: 'Vengan a mí todos los que están cansados y agobiados, y yo les daré descanso.',
    reference: 'Mateo 11:28',
  },
  {
    text: 'No se inquieten por nada; más bien, en toda ocasión, con oración y ruego, presenten sus peticiones a Dios.',
    reference: 'Filipenses 4:6',
  },
  {
    text: 'El Señor es mi pastor, nada me falta; en verdes praderas me hace descansar.',
    reference: 'Salmo 23:1–2',
  },
];

/* =========================
   DAILY VERSE HELPER
========================= */

export function getDailyVerse() {
  const startOfYear = new Date(new Date().getFullYear(), 0, 0).getTime();
  const now = Date.now();
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);

  return DAILY_VERSES[dayOfYear % DAILY_VERSES.length];
}
