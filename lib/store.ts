import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SettingsState {
  arabicFontSize: number;
  translationFontSize: number;
  transliterationFontSize: number;
  showTransliterationEn: boolean;
  showTransliterationBn: boolean;
  showTranslationEn: boolean;
  showTranslationBn: boolean;
  reciter: string;
  setArabicFontSize: (size: number) => void;
  setTranslationFontSize: (size: number) => void;
  setTransliterationFontSize: (size: number) => void;
  setShowTransliterationEn: (show: boolean) => void;
  setShowTransliterationBn: (show: boolean) => void;
  setShowTranslationEn: (show: boolean) => void;
  setShowTranslationBn: (show: boolean) => void;
  setReciter: (reciter: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      arabicFontSize: 28,
      translationFontSize: 16,
      transliterationFontSize: 16,
      showTransliterationEn: true,
      showTransliterationBn: false,
      showTranslationEn: true,
      showTranslationBn: true,
      reciter: 'ar.alafasy',
      setArabicFontSize: (size) => set({ arabicFontSize: size }),
      setTranslationFontSize: (size) => set({ translationFontSize: size }),
      setTransliterationFontSize: (size) => set({ transliterationFontSize: size }),
      setShowTransliterationEn: (show) => set({ showTransliterationEn: show }),
      setShowTransliterationBn: (show) => set({ showTransliterationBn: show }),
      setShowTranslationEn: (show) => set({ showTranslationEn: show }),
      setShowTranslationBn: (show) => set({ showTranslationBn: show }),
      setReciter: (reciter) => set({ reciter }),
    }),
    {
      name: 'quran-settings',
    }
  )
);

export interface BookmarksState {
  bookmarkedAyahs: { surah: number; ayah: number }[];
  favoriteSurahs: number[];
  toggleBookmarkAyah: (surah: number, ayah: number) => void;
  toggleFavoriteSurah: (surah: number) => void;
  isAyahBookmarked: (surah: number, ayah: number) => boolean;
  isSurahFavorite: (surah: number) => boolean;
}

export const useBookmarksStore = create<BookmarksState>()(
  persist(
    (set, get) => ({
      bookmarkedAyahs: [],
      favoriteSurahs: [],
      toggleBookmarkAyah: (surah, ayah) => {
        const { bookmarkedAyahs } = get();
        const exists = bookmarkedAyahs.some((b) => b.surah === surah && b.ayah === ayah);
        if (exists) {
          set({ bookmarkedAyahs: bookmarkedAyahs.filter((b) => !(b.surah === surah && b.ayah === ayah)) });
        } else {
          set({ bookmarkedAyahs: [...bookmarkedAyahs, { surah, ayah }] });
        }
      },
      toggleFavoriteSurah: (surah) => {
        const { favoriteSurahs } = get();
        if (favoriteSurahs.includes(surah)) {
          set({ favoriteSurahs: favoriteSurahs.filter((s) => s !== surah) });
        } else {
          set({ favoriteSurahs: [...favoriteSurahs, surah] });
        }
      },
      isAyahBookmarked: (surah, ayah) => {
        return get().bookmarkedAyahs.some((b) => b.surah === surah && b.ayah === ayah);
      },
      isSurahFavorite: (surah) => {
        return get().favoriteSurahs.includes(surah);
      },
    }),
    {
      name: 'quran-bookmarks',
    }
  )
);

export interface AudioPlayerState {
  currentSurah: number | null;
  currentAyah: number | null;
  globalAyahNumber: number | null;
  isPlaying: boolean;
  audioUrl: string | null;
  playAyah: (surah: number, ayah: number, globalAyahNumber: number, reciter: string) => void;
  playSurah: (surah: number, reciter: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  setNextAyah: (surah: number, ayah: number, globalAyahNumber: number) => void;
}

export const useAudioPlayerStore = create<AudioPlayerState>((set) => ({
  currentSurah: null,
  currentAyah: null,
  globalAyahNumber: null,
  isPlaying: false,
  audioUrl: null,
  playAyah: (surah, ayah, globalAyahNumber, reciter) => {
    const audioUrl = `https://cdn.islamic.network/quran/audio/64/${reciter}/${globalAyahNumber}.mp3`;
    set({ currentSurah: surah, currentAyah: ayah, globalAyahNumber, audioUrl, isPlaying: true });
  },
  playSurah: (surah, reciter) => {
    // We need to fetch the first ayah's global number or just start from the known one.
    // For now, let's just set the surah and let the component handle finding the first ayah.
    // Actually, it's better if the component calls playAyah with the first ayah.
    set({ currentSurah: surah, currentAyah: null, globalAyahNumber: null, isPlaying: true });
  },
  pause: () => set({ isPlaying: false }),
  resume: () => set({ isPlaying: true }),
  stop: () => set({ currentSurah: null, currentAyah: null, globalAyahNumber: null, isPlaying: false, audioUrl: null }),
  setNextAyah: (surah, ayah, globalAyahNumber) => set({ currentSurah: surah, currentAyah: ayah, globalAyahNumber }),
}));
