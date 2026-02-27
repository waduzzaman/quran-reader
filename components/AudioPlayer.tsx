'use client';

import { useAudioPlayerStore, useSettingsStore } from '@/lib/store';
import { Play, Pause, SkipForward, SkipBack, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function AudioPlayer() {
  const { currentSurah, currentAyah, globalAyahNumber, isPlaying, audioUrl, playAyah, pause, resume, stop, setNextAyah } = useAudioPlayerStore();
  const { reciter } = useSettingsStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleCanPlay = () => {
      if (isPlaying) {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.error("Audio play error:", err.message);
          });
        }
      }
    };

    audio.addEventListener('canplay', handleCanPlay);

    if (audioUrl) {
      if (audio.src !== audioUrl) {
        audio.src = audioUrl;
      } else if (isPlaying) {
        // If src is already set and we just toggled isPlaying to true
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.error("Audio play error:", err.message);
          });
        }
      }
      
      if (!isPlaying) {
        audio.pause();
      }
    } else {
      audio.pause();
      audio.removeAttribute('src');
    }

    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, [isPlaying, audioUrl]);

  const handleEnded = () => {
    // Play next ayah
    if (currentSurah && currentAyah && globalAyahNumber) {
      const nextGlobalAyah = globalAyahNumber + 1;
      const nextAyah = currentAyah + 1;
      playAyah(currentSurah, nextAyah, nextGlobalAyah, reciter);
    }
  };

  const handleError = () => {
    // Stop if audio fails to load (e.g., end of surah)
    stop();
  };

  if (!currentSurah) return null;

  return (
    <div className="fixed bottom-16 sm:bottom-0 left-0 right-0 z-40 border-t bg-background/95 backdrop-blur shadow-lg">
      <audio
        ref={audioRef}
        onEnded={handleEnded}
        onError={handleError}
        className="hidden"
      />
      <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex flex-col">
            <span className="text-sm font-medium">Surah {currentSurah}</span>
            {currentAyah && <span className="text-xs text-muted-foreground">Ayah {currentAyah}</span>}
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => {
              if (currentSurah && currentAyah && globalAyahNumber && currentAyah > 1) {
                playAyah(currentSurah, currentAyah - 1, globalAyahNumber - 1, reciter);
              }
            }}
            className="p-2 rounded-full hover:bg-accent"
          >
            <SkipBack className="h-5 w-5" />
          </button>
          <button
            onClick={isPlaying ? pause : resume}
            className="p-3 rounded-full bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>
          <button 
            onClick={() => {
              if (currentSurah && currentAyah && globalAyahNumber) {
                playAyah(currentSurah, currentAyah + 1, globalAyahNumber + 1, reciter);
              }
            }}
            className="p-2 rounded-full hover:bg-accent"
          >
            <SkipForward className="h-5 w-5" />
          </button>
          <button onClick={stop} className="p-2 rounded-full hover:bg-accent ml-4">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
