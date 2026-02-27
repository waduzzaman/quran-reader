import Link from 'next/link';
import { fetchSurahs } from '@/lib/api';

export default async function SurahsPage() {
  const surahs = await fetchSurahs();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold tracking-tight mb-8">All Surahs</h1>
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
  );
}
