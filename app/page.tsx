import Link from 'next/link';
import { fetchSurahs } from '@/lib/api';
import { BookOpen, Search, Bookmark } from 'lucide-react';

export default async function Home() {
  const surahs = await fetchSurahs();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex flex-col items-center text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-emerald-600 dark:text-emerald-500 mb-4">
          The Noble Quran
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl">
          Read, study, and learn the Quran with multiple translations, transliterations, and audio recitations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <Link href="/surahs" className="flex flex-col items-center justify-center p-6 bg-card rounded-2xl shadow-sm border hover:border-emerald-500 transition-colors">
          <BookOpen className="h-8 w-8 text-emerald-600 mb-3" />
          <h2 className="font-semibold text-lg">Read Quran</h2>
          <p className="text-sm text-muted-foreground text-center mt-1">Browse all 114 Surahs</p>
        </Link>
        <Link href="/search" className="flex flex-col items-center justify-center p-6 bg-card rounded-2xl shadow-sm border hover:border-emerald-500 transition-colors">
          <Search className="h-8 w-8 text-emerald-600 mb-3" />
          <h2 className="font-semibold text-lg">Search</h2>
          <p className="text-sm text-muted-foreground text-center mt-1">Search translations</p>
        </Link>
        <Link href="/bookmarks" className="flex flex-col items-center justify-center p-6 bg-card rounded-2xl shadow-sm border hover:border-emerald-500 transition-colors">
          <Bookmark className="h-8 w-8 text-emerald-600 mb-3" />
          <h2 className="font-semibold text-lg">Bookmarks</h2>
          <p className="text-sm text-muted-foreground text-center mt-1">Saved Ayahs & Surahs</p>
        </Link>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Surahs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {surahs.map((surah) => (
            <Link
              key={surah.number}
              href={`/surah/${surah.number}`}
              className="flex items-center justify-between p-4 bg-card rounded-xl border shadow-sm hover:border-emerald-500 transition-colors group"
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-semibold text-sm">
                  {surah.number}
                </div>
                <div>
                  <h3 className="font-semibold group-hover:text-emerald-600 transition-colors">
                    {surah.englishName}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {surah.englishNameTranslation} • {surah.numberOfAyahs} Ayahs
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-arabic text-xl text-emerald-600 dark:text-emerald-500">
                  {surah.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
