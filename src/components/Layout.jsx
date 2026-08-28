import React from 'react';
import FloatingBalloons from './FloatingBalloons';
import MusicControl from './MusicControl';

export default function Layout({ children, audioSrc }) {
  return (
    <div className="relative min-h-screen min-h-[100dvh] w-full bg-gradient-to-b from-[#EAE4F8] via-[#F3EDFB] to-[#FCEEF2] flex flex-col items-center justify-center p-0 sm:p-4 md:p-6 overflow-x-hidden select-none">
      {/* Ambient background particles */}
      <FloatingBalloons />

      {/* Floating Audio Controller */}
      <MusicControl audioSrc={audioSrc} />

      {/* Main Responsive Mobile-First Container */}
      <main className="relative z-10 w-full max-w-[480px] min-h-[100dvh] sm:min-h-[720px] sm:max-h-[920px] sm:rounded-[36px] bg-white/70 backdrop-blur-md sm:border-8 sm:border-white/90 shadow-2xl flex flex-col overflow-hidden transition-all duration-300">
        <div className="flex-1 w-full h-full flex flex-col justify-between p-4 sm:p-6 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
