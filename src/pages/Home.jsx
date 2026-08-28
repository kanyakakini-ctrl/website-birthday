import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from '../components/Layout';
import UnlockScreen from '../components/UnlockScreen';
import SurpriseScreen from '../components/SurpriseScreen';
import BirthdayScreen from '../components/BirthdayScreen';
import MemoryGallery from '../components/MemoryGallery';
import GiftSelection from '../components/GiftSelection';
import FinalMessage from '../components/FinalMessage';
import { getBirthdayConfig } from '../services/birthdayApi';
import defaultBirthdayConfig from '../config/birthdayConfig';

export default function Home() {
  const [config, setConfig] = useState(defaultBirthdayConfig);
  const [currentScreen, setCurrentScreen] = useState('unlock'); // 'unlock' | 'surprise' | 'celebration' | 'gallery' | 'gifts' | 'final'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getBirthdayConfig();
        if (data) {
          setConfig(data);
        }
      } catch (e) {
        console.error('Error loading config:', e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleUnlock = () => setCurrentScreen('surprise');
  const handleYes = () => setCurrentScreen('celebration');
  const handleNextCelebration = () => setCurrentScreen('gallery');
  const handleNextGallery = () => setCurrentScreen('gifts');
  const handleFinishGifts = () => setCurrentScreen('final');
  const handleReplay = () => setCurrentScreen('unlock');

  if (loading) {
    return (
      <Layout>
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full border-4 border-purple-300 border-t-purple-600 animate-spin mb-3" />
          <p className="text-purple-700 font-playful font-semibold text-lg">Preparing your magical surprise... ✨</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout audioSrc={config.music?.audioSrc || '/assets/music/birthday.mp3'}>
      <AnimatePresence mode="wait">
        {currentScreen === 'unlock' && (
          <UnlockScreen
            key="unlock"
            config={config}
            onUnlock={handleUnlock}
          />
        )}

        {currentScreen === 'surprise' && (
          <SurpriseScreen
            key="surprise"
            config={config}
            onYes={handleYes}
          />
        )}

        {currentScreen === 'celebration' && (
          <BirthdayScreen
            key="celebration"
            config={config}
            onNext={handleNextCelebration}
          />
        )}

        {currentScreen === 'gallery' && (
          <MemoryGallery
            key="gallery"
            config={config}
            onNext={handleNextGallery}
          />
        )}

        {currentScreen === 'gifts' && (
          <GiftSelection
            key="gifts"
            config={config}
            onFinishGifts={handleFinishGifts}
          />
        )}

        {currentScreen === 'final' && (
          <FinalMessage
            key="final"
            config={config}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}
