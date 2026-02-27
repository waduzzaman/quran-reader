import { fetchSurah } from '@/lib/api';
import SurahView from './SurahView';

export default async function SurahPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const surahId = parseInt(id, 10);
  
  // We'll fetch the default reciter's audio here, but the client can change it.
  // For simplicity, we fetch the default one.
  const surahData = await fetchSurah(surahId);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <SurahView surahData={surahData} surahId={surahId} />
    </div>
  );
}
