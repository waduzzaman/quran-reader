// lib/api.ts

export const API_BASE = 'https://api.alquran.cloud/v1';

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean | object;
  audio?: string;
  audioSecondary?: string[];
}

export interface SurahDetail {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
}

export const fetchSurahs = async (): Promise<Surah[]> => {
  const res = await fetch(`${API_BASE}/surah`);
  if (!res.ok) throw new Error('Failed to fetch surahs');
  const data = await res.json();
  return data.data;
};

export const fetchSurah = async (id: number, reciter: string = 'ar.alafasy'): Promise<{
  arabic: SurahDetail;
  translationEn: SurahDetail;
  translationBn: SurahDetail;
  transliterationEn: SurahDetail;
}> => {
  // Fetching multiple editions at once
  // quran-uthmani for arabic text
  // en.sahih for english translation
  // bn.bengali for bangla translation
  // en.transliteration for english transliteration
  // audio edition for audio (e.g. ar.alafasy)
  const editions = `quran-uthmani,en.sahih,bn.bengali,en.transliteration,${reciter}`;
  const res = await fetch(`${API_BASE}/surah/${id}/editions/${editions}`);
  if (!res.ok) throw new Error('Failed to fetch surah details');
  const data = await res.json();
  
  return {
    arabic: data.data[0],
    translationEn: data.data[1],
    translationBn: data.data[2],
    transliterationEn: data.data[3],
    // data.data[4] contains audio URLs in the ayahs
  };
};

export const fetchAyahAudio = async (surahId: number, reciter: string = 'ar.alafasy') => {
  const res = await fetch(`${API_BASE}/surah/${surahId}/${reciter}`);
  if (!res.ok) throw new Error('Failed to fetch surah audio');
  const data = await res.json();
  return data.data;
};
