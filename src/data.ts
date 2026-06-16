import { KiwiRecord, SweetnessCategory } from './types';

export const INITIAL_KIWI_RECORDS: KiwiRecord[] = [
  {
    id: 11,
    timestamp: '2026-06-16 12:01:32',
    sweetness: 'Manis',
    brix: 11.29243
  },
  {
    id: 10,
    timestamp: '2026-06-16 12:01:32',
    sweetness: 'Manis',
    brix: 10.68668
  },
  {
    id: 9,
    timestamp: '2026-06-16 12:01:32',
    sweetness: 'Manis',
    brix: 11.46416
  },
  {
    id: 8,
    timestamp: '2026-06-16 12:01:32',
    sweetness: 'Manis',
    brix: 11.7162
  },
  {
    id: 7,
    timestamp: '2026-06-16 12:01:32',
    sweetness: 'Manis',
    brix: 11.04114
  },
  {
    id: 6,
    timestamp: '2026-06-16 12:01:32',
    sweetness: 'Sangat Manis',
    brix: 15.0
  },
  {
    id: 5,
    timestamp: '2026-06-13 22:24:57',
    sweetness: 'Sangat Manis',
    brix: 18.6
  },
  {
    id: 4,
    timestamp: '2026-06-13 22:24:54',
    sweetness: 'Sangat Manis',
    brix: 14.4
  },
  {
    id: 3,
    timestamp: '2026-06-13 22:24:52',
    sweetness: 'Sangat Manis',
    brix: 17.2
  },
  {
    id: 2,
    timestamp: '2026-06-13 22:24:49',
    sweetness: 'Manis',
    brix: 13.2
  },
  {
    id: 1,
    timestamp: '2026-06-13 22:10:51',
    sweetness: 'Manis',
    brix: 12.7
  }
];

export function getSweetnessFromBrix(brix: number): SweetnessCategory {
  if (brix < 6.0) return 'Sangat Asam';
  if (brix < 9.0) return 'Asam';
  if (brix < 14.0) return 'Manis';
  return 'Sangat Manis';
}

export function generateRandomMeasurement(id: number): KiwiRecord {
  // Let's generate a general sugar brix (ranges between 6.0 and 21.0)
  const brixRaw = 7.0 + Math.random() * 14.0;
  const brix = parseFloat(brixRaw.toFixed(5));
  
  const sweetness = getSweetnessFromBrix(brix);

  // Current formatted timestamp
  const now = new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  return {
    id,
    timestamp,
    sweetness,
    brix
  };
}
