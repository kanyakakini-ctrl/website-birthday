import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerSparkles } from './ConfettiCanvas';
import { musicPlayer } from '../utils/audioPlayer';

export default function UnlockScreen({ config, onUnlock }) {
  const [enteredPin, setEnteredPin] = useState('');
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const targetPin = String(config.pin || '1234');
  const maxPinLength = targetPin.length || 4;

  const handleDigitPress = (digit) => {
    if (enteredPin.length < maxPinLength && !isSuccess) {
      musicPlayer.playPop(480 + enteredPin.length * 50);
      const nextPin = enteredPin + digit;
      setEnteredPin(nextPin);
      setIsError(false);

      // Auto-validate when all digits are entered
      if (nextPin.length === maxPinLength) {
        verifyPin(nextPin);
      }
    }
  };

  const handleBackspace = () => {
    if (enteredPin.length > 0 && !isSuccess) {
      musicPlayer.playPop(380);
      setEnteredPin(enteredPin.slice(0, -1));
      setIsError(false);
    }
  };

  const handleClear = () => {
    musicPlayer.playPop(340);
    setEnteredPin('');
    setIsError(false);
  };

  const verifyPin = (pinToTest) => {
    if (pinToTest === targetPin) {
      setIsSuccess(true);
      setIsError(false);
      musicPlayer.playChime();
      triggerSparkles();
      setTimeout(() => {
        onUnlock();
      }, 700);
    } else {
      setIsError(true);
      musicPlayer.playPop(220);
      setErrorMessage('Oops! Wrong PIN 💖 Try again!');
      // Shake and clear
      setTimeout(() => {
        setEnteredPin('');
      }, 600);
    }
  };

  const photoSrc = config.messages?.unlockPhoto || config.photos?.[0]?.url || '/assets/photos/photo1.svg';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex-1 flex flex-col items-center justify-between text-center py-2"
    >
      {/* Top Header */}
      <div className="w-full flex flex-col items-center">
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-1.5 px-3 py-1 bg-purple-100/80 rounded-full text-purple-700 text-xs font-semibold uppercase tracking-wider mb-2 border border-purple-200"
        >
          <span>✨</span> Secret Surprise <span>✨</span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl font-bold font-playful tracking-tight text-purple-900 lowercase drop-shadow-sm">
          {config.messages?.unlockTitle || 'unlock'}
        </h1>
        <p className="text-xs sm:text-sm font-handwritten text-xl sm:text-2xl text-purple-700 font-bold mt-1">
          {config.messages?.unlockSubtitle || 'Enter secret PIN to see your surprise ✨'}
        </p>
      </div>

      {/* Decorative Photo Frame */}
      <motion.div
        className="relative my-3 p-2 bg-gradient-to-tr from-pink-100 via-purple-50 to-indigo-100 rounded-3xl border-4 border-white shadow-lg flex items-center justify-center max-w-[190px] aspect-square"
        whileHover={{ scale: 1.03, rotate: 1 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <div className="w-full h-full rounded-2xl overflow-hidden bg-purple-100 flex items-center justify-center">
          <img
            src={photoSrc}
            alt="Birthday frame"
            className="w-full h-full object-cover rounded-2xl"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/assets/photos/photo1.svg';
            }}
          />
        </div>

        {/* Decorative corner stickers */}
        <span className="absolute -top-2 -left-2 text-2xl animate-bounce">🎈</span>
        <span className="absolute -bottom-2 -right-2 text-2xl animate-pulse">💖</span>
      </motion.div>

      {/* PIN Dots Display & Feedback */}
      <div className="flex flex-col items-center my-1 w-full">
        <motion.div
          animate={isError ? { x: [-12, 12, -8, 8, -4, 4, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3 my-2"
        >
          {Array.from({ length: maxPinLength }).map((_, idx) => {
            const isFilled = idx < enteredPin.length;
            return (
              <motion.div
                key={idx}
                animate={
                  isSuccess
                    ? { scale: [1, 1.3, 1], backgroundColor: '#10B981' }
                    : isFilled
                    ? { scale: [0.8, 1.15, 1] }
                    : {}
                }
                transition={{ duration: 0.2 }}
                className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 transition-all flex items-center justify-center ${
                  isSuccess
                    ? 'border-emerald-400 bg-emerald-400'
                    : isError
                    ? 'border-rose-400 bg-rose-400'
                    : isFilled
                    ? 'border-purple-600 bg-purple-600 shadow-sm'
                    : 'border-purple-300 bg-white/60'
                }`}
              >
                {isFilled && !isSuccess && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white block" />
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Error / Hint message */}
        <div className="h-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isError ? (
              <motion.p
                key="err"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs sm:text-sm font-semibold text-rose-500 font-playful"
              >
                {errorMessage}
              </motion.p>
            ) : (
              <p className="text-[11px] sm:text-xs text-purple-600/70 font-medium">
                {config.messages?.unlockHint || `Default PIN is ${targetPin}`}
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Cute Keypad */}
      <div className="w-full max-w-[280px] grid grid-cols-3 gap-2 sm:gap-2.5 my-1">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <motion.button
            key={num}
            whileHover={{ scale: 1.06, backgroundColor: '#FFFFFF' }}
            whileTap={{ scale: 0.92 }}
            onClick={() => handleDigitPress(String(num))}
            className="h-12 sm:h-13 rounded-2xl bg-white/80 border border-purple-200 shadow-sm text-purple-900 font-playful font-bold text-xl sm:text-2xl flex items-center justify-center active:bg-purple-100 transition-colors cursor-pointer"
          >
            {num}
          </motion.button>
        ))}

        {/* Clear Button */}
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleClear}
          className="h-12 sm:h-13 rounded-2xl bg-purple-50 border border-purple-200 text-purple-600 font-playful font-semibold text-xs sm:text-sm flex items-center justify-center cursor-pointer"
        >
          CLEAR
        </motion.button>

        {/* Zero */}
        <motion.button
          whileHover={{ scale: 1.06, backgroundColor: '#FFFFFF' }}
          whileTap={{ scale: 0.92 }}
          onClick={() => handleDigitPress('0')}
          className="h-12 sm:h-13 rounded-2xl bg-white/80 border border-purple-200 shadow-sm text-purple-900 font-playful font-bold text-xl sm:text-2xl flex items-center justify-center active:bg-purple-100 transition-colors cursor-pointer"
        >
          0
        </motion.button>

        {/* Backspace Button */}
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleBackspace}
          className="h-12 sm:h-13 rounded-2xl bg-purple-50 border border-purple-200 text-purple-600 font-playful font-semibold text-base sm:text-lg flex items-center justify-center cursor-pointer"
          aria-label="Backspace"
        >
          ⌫
        </motion.button>
      </div>
    </motion.div>
  );
}
