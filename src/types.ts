export type SweetnessCategory = 'Sangat Asam' | 'Asam' | 'Manis' | 'Sangat Manis';

export interface KiwiRecord {
  id: number;
  timestamp: string;
  sweetness: SweetnessCategory;
  brix: number;
}

export interface SweetnessThreshold {
  label: SweetnessCategory;
  min: number;
  max: number;
  color: string; // Tailwind hex color or class name
  badgeClass: string;
  textColor: string;
  indicatorColor: string;
}

export const SWEETNESS_CONFIGS: Record<SweetnessCategory, SweetnessThreshold> = {
  'Sangat Asam': {
    label: 'Sangat Asam',
    min: 0,
    max: 6.0,
    color: '#e11d48', // Red-600
    badgeClass: 'bg-rose-50 text-rose-700 border border-rose-250',
    textColor: 'text-rose-600',
    indicatorColor: '#e11d48'
  },
  'Asam': {
    label: 'Asam',
    min: 6.0,
    max: 9.0,
    color: '#ea580c', // Orange-600
    badgeClass: 'bg-orange-50 text-orange-700 border border-orange-250',
    textColor: 'text-orange-600',
    indicatorColor: '#ea580c'
  },
  'Manis': {
    label: 'Manis',
    min: 9.0,
    max: 14.0,
    color: '#16a34a', // Green-600
    badgeClass: 'bg-emerald-50 text-emerald-700 border border-emerald-250',
    textColor: 'text-emerald-600',
    indicatorColor: '#16a34a'
  },
  'Sangat Manis': {
    label: 'Sangat Manis',
    min: 14.0,
    max: 25.0,
    color: '#d97706', // Amber-600
    badgeClass: 'bg-amber-50 text-amber-700 border border-amber-250',
    textColor: 'text-amber-600',
    indicatorColor: '#d97706'
  }
};
