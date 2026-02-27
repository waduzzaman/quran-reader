'use client';

import { useSettingsStore, useBookmarksStore, useAudioPlayerStore } from '@/lib/store';
import { Bookmark, Play, Pause, Share2, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SurahDetail } from '@/lib/api';

interface SurahViewProps {
  surahData: {
    arabic: SurahDetail;
    translationEn: SurahDetail;
    translationBn: SurahDetail;
    transliterationEn: SurahDetail;
  };
  surahId: number;
}

export default function SurahView({ surahData, surahId }: SurahViewProps) {
  const settings = useSettingsStore();
  const bookmarks = useBookmarksStore();
  const audioPlayer = useAudioPlayerStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (audioPlayer.isPlaying && audioPlayer.currentSurah === surahId && audioPlayer.currentAyah) {
      const element = document.getElementById(`ayah-${audioPlayer.currentAyah}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [audioPlayer.isPlaying, audioPlayer.currentAyah, audioPlayer.currentSurah, surahId]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (!mounted) return <div className="animate-pulse space-y-4">
    <div className="h-32 bg-muted rounded-xl"></div>
    <div className="h-64 bg-muted rounded-xl"></div>
  </div>;

  const { arabic, translationEn, translationBn, transliterationEn } = surahData;
  const isFavorite = bookmarks.isSurahFavorite(surahId);

  return (
    <div className="space-y-8">
      {/* Surah Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 p-8 text-center text-white shadow-lg">
        <div className="relative z-10">
          <h1 className="mb-2 text-4xl font-bold">{arabic.englishName}</h1>
          <p className="mb-4 text-emerald-100">{arabic.englishNameTranslation}</p>
          <div className="mb-6 flex items-center justify-center space-x-2 text-sm text-emerald-200">
            <span>{arabic.revelationType}</span>
            <span>•</span>
            <span>{arabic.numberOfAyahs} Ayahs</span>
          </div>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => bookmarks.toggleFavoriteSurah(surahId)}
              className="flex items-center space-x-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur transition-colors hover:bg-white/20"
            >
              <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'Saved' : 'Save Surah'}</span>
            </button>
            <button
              onClick={() => {
                const firstAyah = arabic.ayahs[0];
                if (audioPlayer.currentSurah === surahId && audioPlayer.isPlaying) {
                  audioPlayer.pause();
                } else {
                  audioPlayer.playAyah(surahId, firstAyah.numberInSurah, firstAyah.number, settings.reciter);
                }
              }}
              className="flex items-center space-x-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
            >
              {audioPlayer.currentSurah === surahId && audioPlayer.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{audioPlayer.currentSurah === surahId && audioPlayer.isPlaying ? 'Pause Audio' : 'Play Audio'}</span>
            </button>
          </div>
        </div>
        {/* Decorative background pattern */}
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5 blur-3xl"></div>
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/5 blur-3xl"></div>
      </div>

      {/* Bismillah */}
      {surahId !== 1 && surahId !== 9 && (
        <div className="py-8 text-center">
          <p className="font-arabic text-4xl text-emerald-600 dark:text-emerald-500" style={{ fontSize: `${settings.arabicFontSize + 8}px` }}>
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
        </div>
      )}

      {/* Ayahs List */}
      <div className="space-y-6">
        {arabic.ayahs.map((ayah, index) => {
          const ayahNumber = ayah.numberInSurah;
          const isBookmarked = bookmarks.isAyahBookmarked(surahId, ayahNumber);
          const isPlaying = audioPlayer.currentSurah === surahId && audioPlayer.currentAyah === ayahNumber && audioPlayer.isPlaying;

          // Remove bismillah from the first ayah of surahs (except Surah Al-Fatihah)
          let arabicText = ayah.text;
          if (surahId !== 1 && ayahNumber === 1 && arabicText.startsWith('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ')) {
            arabicText = arabicText.replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ', '');
          }

          return (
            <div
              key={ayah.number}
              id={`ayah-${ayahNumber}`}
              className={`group relative rounded-2xl border p-6 shadow-sm transition-all duration-500 hover:border-emerald-500/50 hover:shadow-md ${
                isPlaying 
                  ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500/50 dark:bg-emerald-900/10' 
                  : 'bg-card'
              }`}
            >
              {/* Ayah Actions & Number */}
              <div className="mb-6 flex items-center justify-between border-b pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  {ayahNumber}
                </div>
                <div className="flex space-x-2 opacity-100 sm:opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    onClick={() => handleCopy(`${arabicText}\n\n${translationEn.ayahs[index].text}`)}
                    className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
                    title="Copy Ayah"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => bookmarks.toggleBookmarkAyah(surahId, ayahNumber)}
                    className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
                    title="Bookmark Ayah"
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-emerald-600 text-emerald-600 dark:fill-emerald-500 dark:text-emerald-500' : ''}`} />
                  </button>
                  <button
                    onClick={() => {
                      if (isPlaying) {
                        audioPlayer.pause();
                      } else {
                        audioPlayer.playAyah(surahId, ayahNumber, ayah.number, settings.reciter);
                      }
                    }}
                    className="rounded-full p-2 text-emerald-600 hover:bg-emerald-50 dark:text-emerald-500 dark:hover:bg-emerald-900/20"
                    title="Play Audio"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Arabic Text */}
              <div
                className={`mb-8 text-right font-arabic leading-loose transition-colors duration-500 ${
                  isPlaying ? 'text-emerald-700 dark:text-emerald-400' : 'text-foreground'
                }`}
                style={{ fontSize: `${settings.arabicFontSize}px`, lineHeight: '2.5' }}
                dir="rtl"
              >
                {arabicText} <span className={isPlaying ? 'text-emerald-600 animate-pulse' : 'text-emerald-600 dark:text-emerald-500'}>۝</span>
              </div>

              {/* Translations & Transliterations */}
              <div className="space-y-4">
                {settings.showTransliterationEn && (
                  <div className="text-muted-foreground" style={{ fontSize: `${settings.transliterationFontSize}px` }}>
                    <span className="font-semibold text-xs uppercase tracking-wider text-emerald-600/70 dark:text-emerald-500/70 block mb-1">Transliteration</span>
                    {transliterationEn.ayahs[index].text}
                  </div>
                )}
                
                {settings.showTranslationEn && (
                  <div className="text-foreground" style={{ fontSize: `${settings.translationFontSize}px` }}>
                    <span className="font-semibold text-xs uppercase tracking-wider text-emerald-600/70 dark:text-emerald-500/70 block mb-1">English</span>
                    {translationEn.ayahs[index].text}
                  </div>
                )}

                {settings.showTranslationBn && (
                  <div className="text-foreground" style={{ fontSize: `${settings.translationFontSize}px` }}>
                    <span className="font-semibold text-xs uppercase tracking-wider text-emerald-600/70 dark:text-emerald-500/70 block mb-1">Bangla</span>
                    {translationBn.ayahs[index].text}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
