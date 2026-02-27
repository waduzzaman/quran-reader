'use client';

import { useBookmarksStore } from '@/lib/store';
import { fetchSurahs, fetchSurah, Surah } from '@/lib/api';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, Play, Trash2 } from 'lucide-react';

export default function BookmarksPage() {
  const { favoriteSurahs, bookmarkedAyahs, toggleFavoriteSurah, toggleBookmarkAyah } = useBookmarksStore();
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    fetchSurahs().then(setSurahs).catch(console.error);
  }, []);

  if (!mounted) return null;

  const favoriteSurahsData = surahs.filter((s) => favoriteSurahs.includes(s.number));

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Bookmarks</h1>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold border-b pb-2 mb-4">Favorite Surahs</h2>
          {favoriteSurahsData.length === 0 ? (
            <p className="text-muted-foreground">No favorite surahs yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {favoriteSurahsData.map((surah) => (
                <div
                  key={surah.number}
                  className="flex items-center justify-between p-4 bg-card rounded-xl border shadow-sm group"
                >
                  <Link href={`/surah/${surah.number}`} className="flex-1">
                    <h3 className="font-semibold group-hover:text-emerald-600 transition-colors">
                      {surah.englishName}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {surah.englishNameTranslation}
                    </p>
                  </Link>
                  <button
                    onClick={() => toggleFavoriteSurah(surah.number)}
                    className="p-2 text-muted-foreground hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-xl font-semibold border-b pb-2 mb-4">Bookmarked Ayahs</h2>
          {bookmarkedAyahs.length === 0 ? (
            <p className="text-muted-foreground">No bookmarked ayahs yet.</p>
          ) : (
            <div className="space-y-4">
              {bookmarkedAyahs.map((bookmark, index) => {
                const surah = surahs.find((s) => s.number === bookmark.surah);
                return (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-card rounded-xl border shadow-sm"
                  >
                    <Link href={`/surah/${bookmark.surah}#ayah-${bookmark.ayah}`} className="flex-1">
                      <h3 className="font-semibold hover:text-emerald-600 transition-colors">
                        {surah?.englishName} - Ayah {bookmark.ayah}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Surah {bookmark.surah}, Ayah {bookmark.ayah}
                      </p>
                    </Link>
                    <button
                      onClick={() => toggleBookmarkAyah(bookmark.surah, bookmark.ayah)}
                      className="p-2 text-muted-foreground hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
