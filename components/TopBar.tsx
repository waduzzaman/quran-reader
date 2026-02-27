'use client';

import Link from 'next/link';
import { Settings, Bookmark, Search, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function TopBar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-bold text-xl tracking-tight text-emerald-600 dark:text-emerald-500">
            Quran Reader
          </span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="/search" className="p-2 rounded-full hover:bg-accent">
            <Search className="h-5 w-5" />
          </Link>
          <Link href="/bookmarks" className="p-2 rounded-full hover:bg-accent hidden sm:block">
            <Bookmark className="h-5 w-5" />
          </Link>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full hover:bg-accent"
          >
            {mounted && theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Link href="/settings" className="p-2 rounded-full hover:bg-accent">
            <Settings className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
