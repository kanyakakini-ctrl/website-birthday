import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerBirthdayConfetti, triggerSparkles } from './ConfettiCanvas';
import { musicPlayer } from '../utils/audioPlayer';

export default function SurpriseScreen({ config, onYes }) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);

  const playfulNoMessages = [
    'No thanks 🙈',
    'Are you sure? 🥺',
    'Nice try! 😜',
    'You cannot say no! 💕',
    'Just click YES! ✨',
    'Pretty please? 🎂',
    'YES is over there! 👉',
  ];

  const handleNoInteraction = (e) => {
    e.preventDefault();
    musicPlayer.playPop(300 + Math.random() * 200);
    setNoCount((prev) => prev + 1);

    // Calculate a small playful random jump offset within safe bounds
    const randomX = (Math.random() - 0.5) * 160;
    const randomY = (Math.random() - 0.5) * 120;
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    musicPlayer.playChime();
    triggerBirthdayConfetti();
    triggerSparkles();
    setTimeout(() => {
      onYes();
    }, 600);
  };

  const currentNoText = playfulNoMessages[Math.min(noCount, playfulNoMessages.length - 1)];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex-1 flex flex-col items-center justify-around text-center py-6 px-2"
    >
      {/* Top Cute Badge */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-2 px-4 py-1.5 bg-pink-100/90 rounded-full text-pink-700 text-xs font-bold uppercase tracking-wider border border-pink-200 shadow-sm"
      >
        <span>🎁</span> Surprise Alert <span>🎁</span>
      </motion.div>

      {/* Center Illustration */}
      <motion.div
        animate={{
          y: [-6, 6, -6],
          rotate: [-2, 2, -2],
        }}
        transition={{
          repeat: Infinity,
          duration: 3.5,
          ease: 'easeInOut',
        }}
        className="relative my-4"
      >
        <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-pink-200 via-purple-100 to-indigo-200 flex items-center justify-center p-4 border-4 border-white shadow-xl">
          <img
            src="/assets/decorations/cake.svg"
            alt="Surprise Cake"
            className="w-28 h-28 sm:w-32 sm:h-32 object-contain"
          />
        </div>
        <span className="absolute -top-1 -right-2 text-3xl animate-bounce">✨</span>
        <span className="absolute -bottom-2 -left-2 text-3xl animate-pulse">💖</span>
      </motion.div>

      {/* Main Question Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-sm bg-white/80 backdrop-blur-md rounded-3xl p-5 border-2 border-purple-100 shadow-lg my-2"
      >
        <h2 className="text-xl sm:text-2xl font-bold font-playful text-purple-950 mb-2">
          {config.messages?.surpriseHeading || 'Hey birthday superstar! 🌸'}
        </h2>
        <p className="text-base sm:text-lg font-body text-purple-800/90 font-semibold whitespace-pre-line leading-relaxed">
          {config.messages?.surpriseMessage || 'I have little surprise for you.\nWanna see it?'}
        </p>
      </motion.div>

      {/* Interactive Action Buttons */}
      <div className="w-full max-w-xs flex flex-col sm:flex-row items-center justify-center gap-4 my-4 relative min-h-[110px]">
        {/* YES Button */}
        <motion.button
          whileHover={{ scale: 1.12, boxShadow: '0 10px 25px -5px rgba(236, 72, 153, 0.5)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleYesClick}
          className="w-full sm:w-auto flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white font-playful font-bold text-lg sm:text-xl shadow-lg border-2 border-pink-200 cursor-pointer flex items-center justify-center gap-2"
        >
          <span>💖</span>
          <span>{config.messages?.yesButtonText || 'YES, Show me!'}</span>
        </motion.button>

        {/* Playful Dodging NO Button */}
        <motion.button
          animate={{
            x: noButtonPosition.x,
            y: noButtonPosition.y,
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          onMouseEnter={handleNoInteraction}
          onTouchStart={handleNoInteraction}
          onClick={handleNoInteraction}
          className="w-full sm:w-auto flex-1 py-3.5 px-4 rounded-2xl bg-purple-100/90 text-purple-700 font-playful font-bold text-base sm:text-lg border-2 border-purple-200 shadow-sm hover:bg-purple-200 transition-colors cursor-pointer select-none"
        >
          {currentNoText}
        </motion.button>
      </div>

      {noCount > 0 && (
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xs text-purple-600 font-semibold font-playful mt-1"
        >
          {noCount >= 3 ? 'Hehe, there is no escaping this surprise! 🥳' : 'Give it a tap! 💖'}
        </motion.p>
      )}
    </motion.div>
  );
}
