import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingBalloons() {
  const decorativeItems = [
    { id: 1, type: 'star', color: '#FFD166', top: '8%', left: '8%', size: 24, delay: 0, dur: 4 },
    { id: 2, type: 'heart', color: '#FF85A1', top: '15%', right: '10%', size: 22, delay: 1, dur: 3.5 },
    { id: 3, type: 'sparkle', color: '#C8B6FF', top: '40%', left: '4%', size: 20, delay: 1.5, dur: 4.5 },
    { id: 4, type: 'balloon', color: '#B5EAD7', top: '65%', right: '6%', size: 36, delay: 0.5, dur: 5 },
    { id: 5, type: 'star', color: '#FFB7B2', bottom: '12%', left: '10%', size: 26, delay: 2, dur: 3.8 },
    { id: 6, type: 'sparkle', color: '#FFD166', bottom: '8%', right: '12%', size: 22, delay: 0.8, dur: 4.2 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {decorativeItems.map((item) => (
        <motion.div
          key={item.id}
          className="absolute select-none opacity-60"
          style={{
            top: item.top,
            bottom: item.bottom,
            left: item.left,
            right: item.right,
          }}
          animate={{
            y: [-8, 8, -8],
            rotate: [-6, 6, -6],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: item.dur,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
        >
          {item.type === 'star' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
            </svg>
          )}

          {item.type === 'heart' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}

          {item.type === 'sparkle' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
              <path d="M12 0L14 9L23 12L14 15L12 24L10 15L1 12L10 9L12 0Z" />
            </svg>
          )}

          {item.type === 'balloon' && (
            <svg width={item.size} height={item.size * 1.3} viewBox="0 0 30 40" fill={item.color}>
              <ellipse cx="15" cy="15" rx="14" ry="15" />
              <polygon points="13,29 17,29 15,32" />
              <path d="M 15 32 Q 13 36 15 40" stroke="#7A7289" strokeWidth="1" fill="none" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
