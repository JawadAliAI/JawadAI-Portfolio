import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import MarqueeSection from './components/MarqueeSection';
import ContactSection from './components/ContactSection';
import CanvasBackground from './components/CanvasBackground';
import CustomCursor from './components/CustomCursor';
import StickyNav from './components/StickyNav';
import StatsSection from './components/StatsSection';
import ScrollProgress from './components/ScrollProgress';

const App = () => {
  const [loaded, setLoaded] = useState(() => {
    return typeof sessionStorage !== 'undefined' && sessionStorage.getItem('loaded') === '1';
  });

  const handleLoadComplete = () => {
    sessionStorage.setItem('loaded', '1');
    setLoaded(true);
  };

  return (
    <>
      <ScrollProgress />
      <AnimatePresence mode="wait">
        {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      <main
        className="relative w-full text-white"
        style={{ overflowX: 'clip', background: '#08080B' }}
      >
        <CustomCursor />
        <CanvasBackground />
        <StickyNav />

        <HeroSection />
        <AboutSection />
        <StatsSection />
        <ServicesSection />
        <ProjectsSection />
        <MarqueeSection />
        <ContactSection />
      </main>
    </>
  );
};

export default App;
