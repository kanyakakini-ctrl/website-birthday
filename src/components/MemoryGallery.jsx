import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { musicPlayer } from '../utils/audioPlayer';

export default function MemoryGallery({ config, onNext }) {
  const photos = config.photos && config.photos.length > 0 ? config.photos : [
    {
      id: 1,
      url: '/assets/photos/photo1.svg',
      caption: 'A wonderful memory together ✨',
      date: 'Special Day 💖',
      note: 'Every moment with you is precious!'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextPhoto = () => {
    musicPlayer.playPop(520);
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    musicPlayer.playPop(440);
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const currentPhoto = photos[currentIndex];

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.92,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 320, damping: 28 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir) => ({
      x: dir < 0 ? 120 : -120,
      opacity: 0,
      scale: 0.92,
      transition: { duration: 0.25 },
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ duration: 0.45 }}
      className="flex-1 flex flex-col items-center justify-between text-center py-2 px-1"
    >
      {/* Gallery Header */}
      <div className="w-full">
        <motion.h2
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl sm:text-3xl font-extrabold font-playful text-purple-900"
        >
          {config.messages?.galleryTitle || 'Our Sweet Memories'}
        </motion.h2>
        <p className="text-xs sm:text-sm font-handwritten text-lg sm:text-xl text-pink-600 font-bold">
          {config.messages?.gallerySubtitle || 'Swipe through some of our favorite moments 📸'}
        </p>
      </div>

      {/* Memory Card Carousel */}
      <div className="relative w-full max-w-[320px] aspect-[4/5] my-2 flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full h-full bg-white/95 rounded-[28px] border-4 border-pink-100 shadow-xl p-3.5 flex flex-col justify-between"
          >
            {/* Photo Container */}
            <div className="w-full flex-1 rounded-2xl overflow-hidden bg-purple-50 border border-purple-100 relative group">
              <img
                src={currentPhoto.url}
                alt={currentPhoto.caption || 'Memory'}
                className="w-full h-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/assets/photos/photo1.svg';
                }}
              />
              {currentPhoto.date && (
                <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                  {currentPhoto.date}
                </div>
              )}
            </div>

            {/* Caption & Note */}
            <div className="pt-3 pb-1 text-center">
              <h4 className="text-sm sm:text-base font-bold font-playful text-purple-950">
                {currentPhoto.caption || `Memory #${currentIndex + 1}`}
              </h4>
              {currentPhoto.note && (
                <p className="text-xs font-handwritten text-base text-pink-600 font-semibold mt-0.5 line-clamp-2">
                  "{currentPhoto.note}"
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Buttons */}
        <button
          onClick={prevPhoto}
          className="absolute -left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-purple-200 shadow-md text-purple-800 flex items-center justify-center font-bold text-base hover:bg-purple-50 transition-colors z-20 cursor-pointer"
          aria-label="Previous Photo"
        >
          ‹
        </button>
        <button
          onClick={nextPhoto}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-purple-200 shadow-md text-purple-800 flex items-center justify-center font-bold text-base hover:bg-purple-50 transition-colors z-20 cursor-pointer"
          aria-label="Next Photo"
        >
          ›
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center gap-1.5 my-1">
        {photos.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              musicPlayer.playPop(480);
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={`transition-all rounded-full cursor-pointer ${
              idx === currentIndex
                ? 'w-6 h-2 bg-pink-500'
                : 'w-2 h-2 bg-purple-200 hover:bg-purple-300'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Continue to Gifts Button */}
      <div className="w-full max-w-xs my-2">
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -4px rgba(236, 72, 153, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            musicPlayer.playPop(560);
            onNext();
          }}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-playful font-bold text-base sm:text-lg shadow-md border-2 border-pink-200 cursor-pointer flex items-center justify-center gap-2"
        >
          <span>🎁</span>
          <span>{config.messages?.galleryNextButton || 'Continue to Gifts 🎁'}</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
