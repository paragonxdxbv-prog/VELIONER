import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = ["MINDSET", "LIFESTYLE", "CRYPTO", "PROGRAM", "COMMUNITY", "JOIN"];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          scrolled ? 'bg-black/95 h-[70px] gpu-accel' : 'bg-gradient-to-b from-black via-black/80 to-transparent h-[100px]'
        }`}
      >
        <div className={`absolute bottom-0 left-0 w-full h-[1px] transition-colors duration-500 ${scrolled ? 'bg-white/20' : 'bg-white/0'}`} />
        {scrolled && <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none" />}
        
        <div className="max-w-[1920px] mx-auto px-6 md:px-12 h-full flex items-center justify-between relative">
          
          {/* Decorative Corners for Scrolled State */}
          {scrolled && (
            <>
              <div className="absolute bottom-0 left-6 w-2 h-2 border-b border-l border-white" />
              <div className="absolute bottom-0 right-6 w-2 h-2 border-b border-r border-white" />
            </>
          )}
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 rounded-full blur-[10px] group-hover:bg-white/40 transition-colors duration-500" />
              <img loading="lazy" src="https://i.pinimg.com/736x/84/d9/de/84d9deb98d4e47bbe3e310db88842c87.jpg" alt="VELIONER Logo" className="relative w-[36px] h-[36px] md:w-[44px] md:h-[44px] object-cover rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-col mt-1 hidden sm:flex">
              <span className="font-cinzel font-bold text-white text-[16px] md:text-[20px] tracking-[0.2em] leading-none">VELIONER</span>
              <span className="font-mono text-white/50 text-[8px] md:text-[9px] tracking-[0.4em] mt-1">EST. 2026</span>
            </div>
          </div>

          {/* Desktop Center Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="group relative font-inter font-medium text-[11px] text-white/60 hover:text-white transition-colors duration-300 tracking-[0.2em]">
                {link}
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_10px_rgba(255,255,255,0.8)]"></span>
              </a>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-[10px] h-[10px] rounded-full bg-white opacity-40 animate-ping"></div>
                <div className="w-[6px] h-[6px] rounded-full bg-white relative z-10 shadow-[0_0_8px_rgba(255,255,255,1)]"></div>
              </div>
              <span className="font-mono text-white/50 text-[10px] tracking-[0.2em] group-hover:text-white transition-colors duration-300">SYSTEM ONLINE</span>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="text-white p-2 relative z-[60]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/98 pt-[100px] px-8 pb-12 flex flex-col justify-between overflow-y-auto gpu-accel"
          >
            <div className="flex flex-col items-center gap-10 mt-8">
              {navLinks.map((link, i) => (
                <motion.a 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link} 
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="font-cinzel tracking-[0.2em] text-3xl text-white/70 hover:text-white transition-colors"
                >
                  {link}
                </motion.a>
              ))}
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="w-full mt-16"
            >
              <div className="flex justify-center gap-8 text-white/50 font-mono text-[12px] tracking-widest">
                <span className="hover:text-white transition-colors cursor-pointer">IG</span>
                <span className="hover:text-white transition-colors cursor-pointer">X</span>
                <span className="hover:text-white transition-colors cursor-pointer">TG</span>
                <span className="hover:text-white transition-colors cursor-pointer">YT</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
