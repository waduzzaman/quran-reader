'use client';

import { useState } from 'react';
import { Search as SearchIcon, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    try {
      // AlQuran Cloud Search API: /search/{keyword}/{surah}/{edition}
      // We can search in English translation (en.sahih)
      const res = await fetch(`https://api.alquran.cloud/v1/search/${query}/all/en.sahih`);
      const data = await res.json();
      
      if (data.code === 200) {
        setResults(data.data.matches);
      } else {
        setError('No results found.');
        setResults([]);
      }
    } catch (err) {
      setError('An error occurred while searching.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Search Quran</h1>

      <form onSubmit={handleSearch} className="relative mb-8">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search in English translation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border bg-card text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 disabled:opacity-50 transition-colors"
        >
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Search'}
        </button>
      </form>

      {error && <p className="text-red-500 text-center">{error}</p>}

      <div className="space-y-4">
        {results.map((match, index) => (
          <div key={index} className="p-6 bg-card rounded-2xl border shadow-sm hover:border-emerald-500/50 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <Link
                href={`/surah/${match.surah.number}#ayah-${match.numberInSurah}`}
                className="font-semibold text-emerald-600 hover:underline"
              >
                {match.surah.englishName} • Ayah {match.numberInSurah}
              </Link>
            </div>
            <p className="text-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: match.text.replace(new RegExp(query, 'gi'), (match: string) => `<mark class="bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 px-1 rounded">${match}</mark>`) }} />
          </div>
        ))}
      </div>
    </div>
  );
}
