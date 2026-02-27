'use client';

import { useSettingsStore } from '@/lib/store';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function SettingsPage() {
  const settings = useSettingsStore();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Settings</h1>

      <div className="space-y-8">
        {/* Appearance */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b pb-2">Appearance</h2>
          <div className="flex items-center justify-between">
            <span className="font-medium">Theme</span>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="bg-background border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        </section>

        {/* Font Sizes */}
        <section className="space-y-6">
          <h2 className="text-xl font-semibold border-b pb-2">Font Sizes</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-medium">Arabic Font Size</span>
              <span className="text-sm text-muted-foreground">{settings.arabicFontSize}px</span>
            </div>
            <input
              type="range"
              min="20"
              max="60"
              value={settings.arabicFontSize}
              onChange={(e) => settings.setArabicFontSize(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
            <p className="font-arabic text-right mt-2" style={{ fontSize: `${settings.arabicFontSize}px` }}>
              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-medium">Translation Font Size</span>
              <span className="text-sm text-muted-foreground">{settings.translationFontSize}px</span>
            </div>
            <input
              type="range"
              min="12"
              max="32"
              value={settings.translationFontSize}
              onChange={(e) => settings.setTranslationFontSize(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
            <p className="mt-2" style={{ fontSize: `${settings.translationFontSize}px` }}>
              In the name of Allah, the Entirely Merciful, the Especially Merciful.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-medium">Transliteration Font Size</span>
              <span className="text-sm text-muted-foreground">{settings.transliterationFontSize}px</span>
            </div>
            <input
              type="range"
              min="12"
              max="32"
              value={settings.transliterationFontSize}
              onChange={(e) => settings.setTransliterationFontSize(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
            <p className="mt-2 text-muted-foreground" style={{ fontSize: `${settings.transliterationFontSize}px` }}>
              Bismillaahir Rahmaanir Raheem
            </p>
          </div>
        </section>

        {/* Translations & Transliterations */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b pb-2">Reading Preferences</h2>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium">English Translation</span>
              <input
                type="checkbox"
                checked={settings.showTranslationEn}
                onChange={(e) => settings.setShowTranslationEn(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 rounded"
              />
            </label>
            
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium">Bangla Translation</span>
              <input
                type="checkbox"
                checked={settings.showTranslationBn}
                onChange={(e) => settings.setShowTranslationBn(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 rounded"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium">English Transliteration</span>
              <input
                type="checkbox"
                checked={settings.showTransliterationEn}
                onChange={(e) => settings.setShowTransliterationEn(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 rounded"
              />
            </label>
          </div>
        </section>

        {/* Audio */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b pb-2">Audio</h2>
          <div className="flex items-center justify-between">
            <span className="font-medium">Default Reciter</span>
            <select
              value={settings.reciter}
              onChange={(e) => settings.setReciter(e.target.value)}
              className="bg-background border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="ar.alafasy">Mishary Rashid Alafasy</option>
              <option value="ar.abdulbasitmurattal">Abdul Basit (Murattal)</option>
              <option value="ar.abdurrahmaansudais">Abdurrahmaan As-Sudais</option>
              <option value="ar.husary">Mahmoud Khalil Al-Husary</option>
            </select>
          </div>
        </section>
      </div>
    </div>
  );
}
