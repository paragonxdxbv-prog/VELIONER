import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Loader() {
  const [phase, setPhase] = useState(1);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(2), 500),
      setTimeout(() => setPhase(3), 1500),
      setTimeout(() => setPhase(4), 2500),
      setTimeout(() => setPhase(5), 3500),
      setTimeout(() => setPhase(6), 4500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const terminalLines = [
    "> INITIALIZING VELIONER PLATFORM...",
    "> LUXURY SYSTEMS ONLINE.",
    "> MINDSET PROTOCOLS LOADING.",
    "> WELCOME, FUTURE ELITE."
  ];

  return (
    <div className="fixed inset-0 bg-black z-[10000] flex flex-col items-center justify-center overflow-hidden">
      {/* Corner Brackets */}
      {phase >= 3 && (
        <>
          <motion.div initial={{ width: 0, height: 0 }} animate={{ width: 40, height: 40 }} transition={{ duration: 0.8 }} className="absolute top-8 left-8 border-t-2 border-l-2 border-white opacity-30 pointer-events-none" />
          <motion.div initial={{ width: 0, height: 0 }} animate={{ width: 40, height: 40 }} transition={{ duration: 0.8 }} className="absolute top-8 right-8 border-t-2 border-r-2 border-white opacity-30 pointer-events-none" />
          <motion.div initial={{ width: 0, height: 0 }} animate={{ width: 40, height: 40 }} transition={{ duration: 0.8 }} className="absolute bottom-8 left-8 border-b-2 border-l-2 border-white opacity-30 pointer-events-none" />
          <motion.div initial={{ width: 0, height: 0 }} animate={{ width: 40, height: 40 }} transition={{ duration: 0.8 }} className="absolute bottom-8 right-8 border-b-2 border-r-2 border-white opacity-30 pointer-events-none" />
        </>
      )}

      {/* Center Line */}
      {phase >= 2 && phase < 4 && (
        <motion.div 
          initial={{ scaleX: 0 }} 
          animate={{ scaleX: 1 }} 
          transition={{ duration: 1, ease: 'easeOut' }}
          className="absolute top-1/2 left-0 w-full h-[1px] bg-white opacity-40 origin-center"
        />
      )}

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo and Wordmark */}
        {phase >= 4 && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-16 h-16 flex justify-center mb-4">
              <img loading="lazy" src="https://i.pinimg.com/736x/84/d9/de/84d9deb98d4e47bbe3e310db88842c87.jpg" alt="VELIONER Logo" className="w-16 h-16 object-contain rounded-full shadow-white-glow animate-pulse" />
            </div>
            
            <div className="flex font-cinzel font-bold tracking-[0.3em] text-white text-3xl mb-2">
              {"VELIONER".split("").map((char, i) => (
                <motion.span 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 + 0.3 }}
                >
                  {char}
                </motion.span>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="font-mono text-[8px] tracking-[0.4em] text-white"
            >
              EST. 2026
            </motion.div>
          </motion.div>
        )}

        {/* Terminal Text */}
        <div className="mt-12 h-24 flex flex-col items-center">
          {phase >= 5 && terminalLines.map((line, index) => (
             <TerminalLine key={index} text={line} delay={index * 0.25} />
          ))}
        </div>
      </div>

      {/* Loading Bar at Bottom */}
      {phase >= 6 && (
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease: 'linear' }}
          className="absolute bottom-0 left-0 w-full h-[2px] bg-white origin-left"
        />
      )}

      {/* Flash */}
      <AnimatePresence>
        {phase === 6 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-white z-50 pointer-events-none mix-blend-screen"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function TerminalLine({ text, delay }: { text: string, delay: number, key?: number | string }) {
  const [content, setContent] = useState("");

  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setContent(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 25);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <div className="font-mono text-[10px] text-white mb-1 opacity-80 tracking-widest text-center w-full">
      {content}
      <span className="animate-pulse ml-1">_</span>
    </div>
  );
}
