import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BackToTop from './components/ui/BackToTop';
import { motion, AnimatePresence } from 'motion/react';

// Lazy load below-the-fold components for better performance
const Ticker = lazy(() => import('./components/Ticker'));
const Gallery = lazy(() => import('./components/Gallery'));
const GlobalAccess = lazy(() => import('./components/GlobalAccess'));
const TacticalFramework = lazy(() => import('./components/TacticalFramework'));
const TheCode = lazy(() => import('./components/TheCode'));
const AscensionPath = lazy(() => import('./components/AscensionPath'));
const DigitalEmpire = lazy(() => import('./components/DigitalEmpire'));
const CinematicShowcase = lazy(() => import('./components/CinematicShowcase'));
const Brotherhood = lazy(() => import('./components/Brotherhood'));
const Pricing = lazy(() => import('./components/Pricing'));
const FinalAscension = lazy(() => import('./components/FinalAscension'));
const Footer = lazy(() => import('./components/Footer'));

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Initial loader timeout
    const timer = setTimeout(() => {
      setLoading(false);
      window.scrollTo(0, 0); 
    }, 2000);

    return () => {
      clearTimeout(timer);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-black min-h-screen text-white relative">
      <CustomCursor />
      <ScrollProgress />
      <BackToTop />
      <AnimatePresence mode="wait">
        {loading && <Loader />}
      </AnimatePresence>
      
      {!loading && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1.5, ease: "circOut" }}
           className="will-change-opacity"
        >
          <Navbar />
          <Hero />
          <Suspense fallback={<div className="h-screen bg-black" />}>
            <Ticker />
            <Gallery />
            <GlobalAccess />
            <TheCode />
            <TacticalFramework />
            <AscensionPath />
            <DigitalEmpire />
            <CinematicShowcase />
            <Brotherhood />
            <Pricing />
            <FinalAscension />
            <Footer />
          </Suspense>
        </motion.div>
      )}
    </div>
  );
}

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if device is touch
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove);
    const rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="hidden md:block pointer-events-none fixed inset-0 z-[9999] mix-blend-difference">
      <div 
        ref={cursorRef} 
        className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-transform duration-100 ease-out will-change-transform" 
      />
      <div 
        ref={ringRef} 
        className="absolute w-8 h-8 border border-white/30 rounded-full transition-transform duration-300 ease-out will-change-transform"
      />
    </div>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (docHeight > 0) {
            setProgress((scrollY / docHeight) * 100);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-white/50 to-white z-[100]" style={{ width: `${progress}%` }} />
  );
}
