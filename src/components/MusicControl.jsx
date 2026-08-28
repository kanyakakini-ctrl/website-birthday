import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { musicPlayer } from '../utils/audioPlayer';

export default function MusicControl({ audioSrc = '/assets/music/birthday.mp3' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    musicPlayer.init(audioSrc);

    // Auto-start music on the first user interaction anywhere on page
    const handleFirstTouch = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        musicPlayer.play();
        setIsPlaying(true);
        window.removeEventListener('click', handleFirstTouch);
        window.removeEventListener('keydown', handleFirstTouch);
        window.removeEventListener('touchstart', handleFirstTouch);
      }
    };

    window.addEventListener('click', handleFirstTouch);
    window.addEventListener('keydown', handleFirstTouch);
    window.addEventListener('touchstart', handleFirstTouch);

    return () => {
      window.removeEventListener('click', handleFirstTouch);
      window.removeEventListener('keydown', handleFirstTouch);
      window.removeEventListener('touchstart', handleFirstTouch);
    };
  }, [audioSrc, hasInteracted]);

  const toggleMusic = (e) => {
    e.stopPropagation();
    const playing = musicPlayer.toggle();
    setIsPlaying(playing);
    setHasInteracted(true);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-md border-2 border-purple-200 shadow-md text-purple-700 hover:bg-white transition-all cursor-pointer"
        title={isPlaying ? 'Pause Birthday Music' : 'Play Birthday Music'}
        aria-label={isPlaying ? 'Pause Birthday Music' : 'Play Birthday Music'}
      >
        <span className="text-xl leading-none">
          {isPlaying ? '🎶' : '🔇'}
        </span>
        <span className="text-xs font-semibold font-playful tracking-wide hidden sm:inline text-purple-800">
          {isPlaying ? 'Music Playing' : 'Music Muted'}
        </span>

        {isPlaying && (
          <motion.div
            className="flex gap-0.5 items-end h-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.span
              animate={{ height: ['4px', '12px', '4px'] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut' }}
              className="w-1 bg-purple-500 rounded-full"
            />
            <motion.span
              animate={{ height: ['8px', '16px', '6px'] }}
              transition={{ repeat: Infinity, duration: 0.9, delay: 0.2, ease: 'easeInOut' }}
              className="w-1 bg-pink-400 rounded-full"
            />
            <motion.span
              animate={{ height: ['6px', '14px', '4px'] }}
              transition={{ repeat: Infinity, duration: 0.7, delay: 0.4, ease: 'easeInOut' }}
              className="w-1 bg-indigo-500 rounded-full"
            />
          </motion.div>
        )}
      </motion.button>
    </div>
  );
}
