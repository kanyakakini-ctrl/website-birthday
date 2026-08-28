import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerBirthdayConfetti, triggerSparkles } from './ConfettiCanvas';
import { musicPlayer } from '../utils/audioPlayer';

export default function GiftSelection({ config, onFinishGifts }) {
  const gifts = config.gifts && config.gifts.length > 0 ? config.gifts : [];
  const [selectedGift, setSelectedGift] = useState(null);
  const [openedGifts, setOpenedGifts] = useState({});

  const handleOpenGift = (gift) => {
    setSelectedGift(gift);
    setOpenedGifts((prev) => ({ ...prev, [gift.id]: true }));
    musicPlayer.playUnbox();
    triggerBirthdayConfetti();
    triggerSparkles();
  };

  const closeReveal = () => {
    musicPlayer.playPop(420);
    setSelectedGift(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ duration: 0.45 }}
      className="flex-1 flex flex-col items-center justify-between text-center py-2 px-1 relative"
    >
      {/* Header */}
      <div className="w-full">
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="inline-block px-3 py-1 bg-pink-100/90 rounded-full text-pink-700 text-xs font-bold uppercase tracking-wider mb-1 border border-pink-200"
        >
          🎁 Special Surprises 🎁
        </motion.div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-playful lowercase tracking-tight text-purple-900">
          {config.messages?.giftSelectionTitle || 'select any gift'}
        </h2>
        <p className="text-xs sm:text-sm font-handwritten text-lg sm:text-xl text-purple-700 font-bold max-w-xs mx-auto">
          {config.messages?.giftSelectionSubtitle || 'Tap a gift box to reveal a special surprise! 🎀'}
        </p>
      </div>

      {/* Gift Boxes Grid */}
      <div className="w-full max-w-[340px] grid grid-cols-1 sm:grid-cols-1 gap-3.5 my-3">
        {gifts.map((gift, idx) => {
          const isOpened = openedGifts[gift.id];
          return (
            <motion.div
              key={gift.id || idx}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleOpenGift(gift)}
              className={`p-3.5 rounded-3xl bg-white/90 border-2 cursor-pointer transition-all shadow-md flex items-center gap-3.5 text-left ${
                isOpened ? 'border-pink-300 bg-pink-50/70' : 'border-purple-100 hover:border-purple-300'
              }`}
            >
              {/* Gift Box Icon */}
              <motion.div
                animate={isOpened ? {} : { rotate: [-3, 3, -3], y: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 2.5 + idx * 0.4, ease: 'easeInOut' }}
                className="w-16 h-16 sm:w-18 sm:h-18 flex-shrink-0 relative flex items-center justify-center"
              >
                <img
                  src={gift.image || `/assets/gifts/gift${(idx % 3) + 1}.svg`}
                  alt={gift.title}
                  className="w-full h-full object-contain filter drop-shadow-sm"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `/assets/gifts/gift${(idx % 3) + 1}.svg`;
                  }}
                />
                {isOpened && (
                  <span className="absolute -top-1 -right-1 text-sm bg-emerald-500 text-white rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    ✓
                  </span>
                )}
              </motion.div>

              {/* Gift Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg font-bold font-playful text-purple-950 truncate">
                    {gift.title || `Gift #${idx + 1}`}
                  </h3>
                  {gift.surpriseTag && (
                    <span className="text-[10px] bg-purple-100 text-purple-700 font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                      {gift.surpriseTag}
                    </span>
                  )}
                </div>
                <p className="text-xs text-purple-600/80 font-medium font-body mt-0.5">
                  {isOpened ? '✨ Tap to view message again' : '🎁 Tap to unbox & reveal!'}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Next Step / Final Button */}
      <div className="w-full max-w-xs my-2">
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -4px rgba(168, 85, 247, 0.45)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            musicPlayer.playPop(520);
            onFinishGifts();
          }}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-rose-400 text-white font-playful font-bold text-base sm:text-lg shadow-md border-2 border-purple-200 cursor-pointer flex items-center justify-center gap-2"
        >
          <span>💌</span>
          <span>Final Birthday Letter ✨</span>
        </motion.button>
      </div>

      {/* Gift Reveal Modal Overlay */}
      <AnimatePresence>
        {selectedGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeReveal}
          >
            <motion.div
              initial={{ scale: 0.7, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="w-full max-w-sm bg-white rounded-[32px] p-6 text-center border-4 border-pink-200 shadow-2xl relative flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Cross Button */}
              <button
                onClick={closeReveal}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Close"
              >
                ✕
              </button>

              {/* Sparkle Icon */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="w-20 h-20 mb-2 flex items-center justify-center"
              >
                <img
                  src={selectedGift.image || '/assets/gifts/gift1.svg'}
                  alt={selectedGift.title}
                  className="w-full h-full object-contain"
                />
              </motion.div>

              <span className="text-xs font-bold uppercase tracking-wider text-pink-600 bg-pink-100 px-3 py-1 rounded-full mb-1">
                {selectedGift.surpriseTag || 'Surprise Unlocked! ✨'}
              </span>

              <h3 className="text-2xl font-bold font-playful text-purple-950 mb-2">
                {selectedGift.title}
              </h3>

              {/* Special photo if configured with POP animation */}
              {selectedGift.specialPhoto && (
                <motion.div
                  initial={{ scale: 0, rotate: -15, y: 20 }}
                  animate={{ scale: 1, rotate: 0, y: 0 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 14, delay: 0.1 }}
                  className="relative w-full max-w-[210px] aspect-square rounded-3xl p-2 bg-gradient-to-tr from-pink-200 via-purple-100 to-yellow-100 border-4 border-pink-300 shadow-xl my-2 flex items-center justify-center group"
                >
                  <div className="w-full h-full rounded-2xl overflow-hidden bg-white shadow-inner flex items-center justify-center">
                    <img
                      src={selectedGift.specialPhoto}
                      alt="Gift surprise"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/assets/photos/photo1.png';
                      }}
                    />
                  </div>
                  {/* Playful animated pop stickers */}
                  <motion.span
                    animate={{ scale: [1, 1.2, 1], rotate: [-10, 10, -10] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-3 -right-3 text-3xl drop-shadow-md"
                  >
                    🎀
                  </motion.span>
                  <motion.span
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                    className="absolute -bottom-2 -left-2 text-2xl drop-shadow-md"
                  >
                    ✨
                  </motion.span>
                </motion.div>
              )}

              {/* Personalized Message */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-purple-50/80 rounded-2xl p-4 my-2 border border-purple-100 w-full"
              >
                <p className="text-sm sm:text-base font-body text-purple-900 font-semibold leading-relaxed">
                  {selectedGift.message}
                </p>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={closeReveal}
                className="w-full py-3 mt-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-playful font-bold text-base shadow-md cursor-pointer"
              >
                Awesome! 💖
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
