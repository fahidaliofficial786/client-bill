/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Section } from './types';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import ListenSection from './components/ListenSection';
import WorksSection from './components/WorksSection';
import ConductingSection from './components/ConductingSection';
import WritingSection from './components/WritingSection';
import ScheduleSection from './components/ScheduleSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import { AnimatePresence, motion } from 'motion/react';
import audioActiveSynth from './utils/audioEngine';

export default function App() {
  const [section, setSection] = useState<Section>('home');
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrackType, setActiveTrackType] = useState<'glacier' | 'icicle' | 'hare' | null>(null);

  // Directly play a track from another screen (e.g., from Home)
  const playTrackDirectly = (type: 'glacier' | 'icicle' | 'hare') => {
    setActiveTrackType(type);
    setIsPlaying(true);
    audioActiveSynth.play(type, () => {});
  };

  // Sync scroll behavior to top on tab selection
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [section]);

  const renderSectionContent = () => {
    switch (section) {
      case 'home':
        return (
          <HomeSection 
            setSection={setSection} 
            playTrackDirectly={playTrackDirectly} 
          />
        );
      case 'listen':
        return (
          <ListenSection
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            activeTrackType={activeTrackType}
            setActiveTrackType={setActiveTrackType}
          />
        );
      case 'works':
        return <WorksSection />;
      case 'conducting':
        return <ConductingSection />;
      case 'writing':
        return <WritingSection />;
      case 'schedule':
        return <ScheduleSection />;
      case 'about':
        return <AboutSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return (
          <HomeSection 
            setSection={setSection} 
            playTrackDirectly={playTrackDirectly} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 flex flex-col justify-between">
      
      {/* Dynamic Aura background gradient sweeps */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-1%, right-[-10%] w-[50%] h-[50%] bg-indigo-950/15 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen justify-between">
        
        {/* Navigation panel */}
        <Navigation currentSection={section} setSection={setSection} />

        {/* Primary Main Content Stage */}
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="outline-none"
            >
              {renderSectionContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Global structured footer */}
        <Footer setSection={setSection} />

      </div>
    </div>
  );
}
