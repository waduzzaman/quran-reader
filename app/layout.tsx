import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from 'next-themes';
import TopBar from '@/components/TopBar';
import BottomNav from '@/components/BottomNav';
import AudioPlayer from '@/components/AudioPlayer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Quran Reader',
  description: 'A mobile-first, fully responsive Quran web application.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning className="min-h-screen bg-background font-sans antialiased pb-16 sm:pb-0">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <TopBar />
          <main className="flex-1 max-w-7xl mx-auto w-full">{children}</main>
          <AudioPlayer />
          <BottomNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
