export const ASSETS = {
  maya: '/src/assets/images/character_micah_v5_1797356818679.jpg',
  jordan: '/src/assets/images/character_liam_v5_1797356820017.jpg',
  hero: '/src/assets/images/hero_hourglass_bitcoin_1797358045827.jpg',
} as const;

export interface SlideMeta {
  id: number;
  label: string;
  shortTitle: string;
}

export const SLIDES: SlideMeta[] = [
  { id: 1, label: '01', shortTitle: 'Start' },
  { id: 2, label: '02', shortTitle: 'Characters' },
  { id: 3, label: '03', shortTitle: 'Micah (25)' },
  { id: 4, label: '04', shortTitle: 'Liam (35)' },
  { id: 5, label: '05', shortTitle: 'Reality Check' },
  { id: 6, label: '06', shortTitle: 'Estimates' },
  { id: 7, label: '07', shortTitle: 'Debate' },
  { id: 8, label: '08', shortTitle: 'Winner' },
  { id: 9, label: '09', shortTitle: 'Why' },
  { id: 10, label: '10', shortTitle: 'Thank You' },
];
