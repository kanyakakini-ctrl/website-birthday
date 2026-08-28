import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { triggerBirthdayConfetti, triggerSparkles } from './ConfettiCanvas';

export default function BirthdayScreen({ config, onNext }) {
  useEffect(() => {
    triggerBirthdayConfetti();
    const timer = setTimeout(() => {
      triggerSparkles();
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const photoSrc = config.messages?.celebrationPhoto || config.photos?.[0]?.url || '/assets/photos/photo1.svg';
  const recipientName = config.recipientName || 'Birthday Superstar';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ duration: 0.45 }}
      className="flex-1 flex flex-col items-center justify-between text-center py-3 px-1"
    >
      {/* Decorative Bunting Banner */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="w-full max-w-[340px] mb-1"
      >
        <img
          src="/assets/decorations/ribbon-banner.svg"
          alt="Bunting Banner"
          className="w-full h-auto drop-shadow-sm"
        />
      </motion.div>

      {/* Main HAPPY BIRTHDAY Heading */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 20 }}
        className="my-1"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold font-playful tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 drop-shadow-sm leading-tight">
          {config.messages?.birthdayTitle || 'HAPPY BIRTHDAY'}
        </h1>
        <motion.p
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-2xl sm:text-3xl font-handwritten text-pink-600 font-bold mt-0.5"
        >
          ✨ {recipientName} ✨
        </motion.p>
      </motion.div>

      {/* Decorative Frame with Featured Photo */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.4 }}
        className="relative my-3 p-3 bg-white/90 rounded-[32px] border-4 border-pink-200 shadow-xl max-w-[240px] aspect-square flex items-center justify-center group"
      >
        <div className="w-full h-full rounded-2xl overflow-hidden bg-purple-50 flex items-center justify-center border-2 border-purple-100">
          <img
            src={photoSrc}
            alt={recipientName}
            className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/assets/photos/photo1.svg';
            }}
          />
        </div>

        {/* Cute stickers around the frame */}
        <motion.div
          animate={{ rotate: [-8, 8, -8], y: [-3, 3, -3] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="absolute -top-3 -right-3 text-3xl"
        >
          👑
        </motion.div>
        <motion.div
          animate={{ rotate: [8, -8, 8], y: [3, -3, 3] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
          className="absolute -bottom-3 -left-3 text-3xl"
        >
          🎂
        </motion.div>
      </motion.div>

      {/* Subtitle / Birthday Wish text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="text-sm sm:text-base font-body font-semibold text-purple-900/90 max-w-xs px-2 my-1"
      >
        {config.messages?.birthdaySubtitle || 'Wishing you the most magical and joyful day ever! 🎂🎈'}
      </motion.p>

      {/* Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="w-full max-w-xs my-2"
      >
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 12px 25px -4px rgba(168, 85, 247, 0.45)' }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-rose-400 text-white font-playful font-bold text-base sm:text-lg shadow-lg border-2 border-purple-200 cursor-pointer flex items-center justify-center gap-2"
        >
          <span>📸</span>
          <span>{config.messages?.celebrationButtonText || 'Open Memories & Surprises ✨'}</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
