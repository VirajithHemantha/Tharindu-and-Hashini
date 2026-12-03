import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { FloatingPetals } from './components/FloatingPetals';

import { Countdown } from './components/Countdown';
import { Celebration } from './components/Celebration';
import { NoteFromUs } from './components/NoteFromUs';
import { RSVPForm } from './components/RSVPForm';
import { WishesForm } from './components/WishesForm';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import { IntroVideo } from './components/IntroVideo';

import { HeroContent } from './components/HeroContent';
import { CornerFlowers } from './components/CornerFlowers';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AdminPage } from './components/AdminPage';
import { WEDDING } from './weddingConfig';

function LandingPage() {
  const [showIntro, setShowIntro] = useState(true);
  const [showMain, setShowMain] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // Once a guest mutes, the music stays off until they turn it back on.
  const userMutedRef = useRef(false);

  const weddingDate = WEDDING.date;

  const playMusic = () => {
    audioRef.current?.play().catch((err) => console.log('Audio play blocked: ', err));
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      userMutedRef.current = false;
      playMusic();
    } else {
      userMutedRef.current = true;
      audio.pause();
    }
  };

  // Browsers may block sound until the guest interacts, so start on the first tap or scroll.
  useEffect(() => {
    if (showIntro) return;

    const events = ['pointerdown', 'touchstart', 'scroll', 'keydown'] as const;
    const stop = () => events.forEach((ev) => window.removeEventListener(ev, handleInteraction));
    function handleInteraction() {
      stop();
      if (!userMutedRef.current && audioRef.current?.paused) playMusic();
    }
    events.forEach((ev) => window.addEventListener(ev, handleInteraction, { passive: true }));
    return stop;
  }, [showIntro]);

  const handleVideoComplete = () => {
    setShowIntro(false);
    // Try to start music immediately after the intro video ends
    playMusic();
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-[#A68846] selection:text-[#111111] overflow-x-hidden bg-transparent">
      {/* Global Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-screen h-screen object-cover -z-10"
      >
        <source src="/Animation_circles_rotating_samah…_202608061757.mp4" type="video/mp4" />
      </video>

      <FloatingPetals />

      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/hetaka-mangala-mudu-da-mahiru-senarathne-yashodha-medagedara%20(1).mp3"
        loop
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />

      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroVideo key="intro" onComplete={handleVideoComplete} />
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="relative z-10"
          >
            {/* Music on / off */}
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={isMusicPlaying ? 'Mute music' : 'Play music'}
              aria-pressed={!isMusicPlaying}
              className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-[60] w-12 h-12 rounded-full flex items-center justify-center bg-ivory/90 backdrop-blur-md border border-gold/50 text-gold-deep shadow-[0_10px_25px_-10px_rgba(122,92,30,0.6)] hover:bg-ivory active:scale-95 transition"
            >
              {isMusicPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>



            <HeroContent />


            <NoteFromUs />

            <Countdown targetDate={weddingDate} />

            <Celebration />

            <Gallery />





            <RSVPForm />

            <WishesForm />

            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/:guestName" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}
