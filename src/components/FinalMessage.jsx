import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { triggerBirthdayConfetti, triggerSparkles } from './ConfettiCanvas';
import { musicPlayer } from '../utils/audioPlayer';

export default function FinalMessage({ config, onReplay }) {
  useEffect(() => {
    triggerBirthdayConfetti();
    const timer = setTimeout(() => {
      triggerSparkles();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const photoSrc = config.messages?.finalPhoto || config.photos?.[0]?.url || '/assets/photos/photo1.png';
  const recipientName = config.recipientName || 'Gawar';

  const defaultLetter = [
    `Dear ${recipientName},`,
    'HAPPY 25th BIRTHDAY, old man! 🥳😂',
    '— With all my love & best wishes 💕'
  ];

  const letterLines = Array.isArray(config.messages?.finalLetter)
    ? config.messages.finalLetter
    : defaultLetter;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ duration: 0.45 }}
      className="flex-1 flex flex-col items-center justify-between text-center py-2 px-1"
    >
      {/* Top Badge */}
      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-pink-100/90 rounded-full text-pink-700 text-xs font-bold uppercase tracking-wider mb-1 border border-pink-200 shadow-sm"
      >
        <span>💖</span> From The Heart <span>💖</span>
      </motion.div>

      {/* Main Heading */}
      <motion.h2
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-2xl sm:text-3xl font-extrabold font-playful text-purple-950"
      >
        {config.messages?.finalHeading || 'Happy 25th Birthday, Gawar! 🥳❤️'}
      </motion.h2>

      {/* Photo Frame & Letter Card */}
      <div className="w-full max-w-[360px] my-2 flex flex-col items-center">
        {/* Cute Photo */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="relative -mb-6 z-20 w-22 h-22 sm:w-26 sm:h-26 rounded-full p-1.5 bg-white border-4 border-pink-300 shadow-lg"
        >
          <img
            src={photoSrc}
            alt={recipientName}
            className="w-full h-full object-cover rounded-full"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/assets/photos/photo1.png';
            }}
          />
          <span className="absolute -bottom-1 -right-1 text-2xl">👑</span>
        </motion.div>

        {/* Letter Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full pt-8 pb-5 px-5 bg-white/95 rounded-[30px] border-3 border-purple-100 shadow-xl text-left max-h-[380px] overflow-y-auto"
        >
          <div className="space-y-3 text-purple-950 font-body text-xs sm:text-sm font-medium leading-relaxed">
            {letterLines.map((line, idx) => {
              const isGreeting = idx === 0;
              const isSignature = idx === letterLines.length - 1;

              return (
                <p
                  key={idx}
                  className={`whitespace-pre-line ${
                    isGreeting
                      ? 'font-bold font-playful text-pink-600 text-base sm:text-lg border-b border-pink-100 pb-1.5'
                      : isSignature
                      ? 'font-handwritten text-lg sm:text-xl text-purple-800 font-bold text-right pt-2 border-t border-purple-100 mt-2'
                      : 'text-purple-900/90'
                  }`}
                >
                  {line}
                </p>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Replay Surprise Button */}
      <div className="w-full max-w-xs my-2">
        <motion.button
          whileHover={{ scale: 1.06, boxShadow: '0 10px 25px -4px rgba(236, 72, 153, 0.45)' }}
          whileTap={{ scale: 0.94 }}
          onClick={() => {
            musicPlayer.playChime();
            onReplay();
          }}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-playful font-bold text-base sm:text-lg shadow-lg border-2 border-pink-200 cursor-pointer flex items-center justify-center gap-2"
        >
          <span>🔄</span>
          <span>{config.messages?.replayButtonText || 'Replay Surprise 🔄'}</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
