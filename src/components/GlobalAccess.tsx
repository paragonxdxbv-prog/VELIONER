import { motion } from 'motion/react';
import { useRef } from 'react';

export default function GlobalAccess() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="relative w-full bg-black py-32 flex flex-col items-center overflow-hidden border-t border-white/5">
      
      {/* Background Matrix Pattern & Grid */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0 pointer-events-none mix-blend-overlay" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none" />

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 w-full flex flex-col gap-16 relative z-10">
        
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto w-full">
           <span className="font-mono text-white/50 text-[10px] tracking-[0.4em] uppercase mb-4">[ VELIONER PLATINUM CORRIDOR ]</span>
           <h2 className="font-cinzel font-bold text-white text-3xl md:text-5xl lg:text-6xl tracking-[0.1em] leading-[1.1]">
             GLOBAL AUTHORITY
           </h2>
           <p className="font-inter text-white/50 text-sm md:text-base mt-6 max-w-xl mx-auto">
             Deploy capital silently. The network connects the unconnectable, forging a global infrastructure of uncompromised wealth generation.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
          
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-1 lg:col-span-2 relative p-8 border border-white/10 bg-neutral-900 overflow-hidden flex items-center justify-center rounded-sm"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/80 to-neutral-900 z-10" />
             
             {/* Map / Grid Visualization */}
             <div className="relative z-20 w-full h-[300px] md:h-[400px] border border-white/10 flex items-center justify-center p-6 bg-black/50">
                <div className="w-full flex justify-between items-start opacity-30 pointer-events-none">
                  {/* Decorative Elements */}
                  <div className="flex flex-wrap gap-2 animate-pulse w-2/3">
                    {Array.from({ length: 40 }).map((_, i) => (
                      <div key={i} className={`h-1 bg-white/50 ${i % 3 === 0 ? 'w-12' : i % 2 === 0 ? 'w-6' : 'w-24'}`} />
                    ))}
                  </div>
                </div>

                {/* Central Status UI */}
                <div className="absolute bg-black/95 border border-white/20 p-6 shadow-[0_0_30px_rgba(255,255,255,0.05)] w-[80%] max-w-sm gpu-accel">
                   <h3 className="font-cinzel text-xl text-white tracking-widest border-b border-white/10 pb-4 mb-4">MEMBER ROSTER</h3>
                   
                   <div className="flex flex-col gap-4">
                     {[ { label: "DUBAI", stat: "1,248" }, { label: "LONDON", stat: "893" }, { label: "MIA/NYC", stat: "3,401" } ].map((m,i) => (
                       <div key={i} className="flex items-center justify-between font-mono text-xs text-white/70">
                         <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                            <span>NODE {m.label}</span>
                         </div>
                         <span className="text-white bg-white/10 px-2 py-0.5 rounded-sm">{m.stat} UNITS</span>
                       </div>
                     ))}
                   </div>
                </div>
             </div>

             {/* Corner ACCENTS */}
             <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/40 z-20" />
             <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/40 z-20" />
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
             {/* Sub Card A */}
             <div className="relative p-6 border border-white/10 bg-neutral-900 overflow-hidden rounded-sm flex-1 flex flex-col justify-between">
                <div className="absolute inset-0 bg-[url('https://i.pinimg.com/736x/8a/e3/2f/8ae32f05eb1b1e69b59be7c211fbbe83.jpg')] opacity-20 object-cover mix-blend-luminosity z-0 grayscale" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
                <div className="relative z-20">
                  <span className="font-mono text-[9px] text-white/50 tracking-[0.2em]">01 // DEPLOY</span>
                </div>
                <div className="relative z-20 mt-12">
                  <h3 className="font-cinzel text-xl text-white tracking-widest mb-2">CAPITAL PROTOCOL</h3>
                  <p className="font-inter text-xs text-white/50">Rapid liquidity and capital preservation mechanisms.</p>
                </div>
             </div>

             {/* Sub Card B */}
             <div className="relative p-6 border border-white/10 bg-neutral-900 overflow-hidden rounded-sm flex-1 flex flex-col justify-between">
                <div className="absolute inset-0 bg-black/60 z-10" />
                <div className="relative z-20">
                  <span className="font-mono text-[9px] text-white/50 tracking-[0.2em]">02 // PROTECT</span>
                </div>
                <div className="relative z-20 mt-12">
                  <h3 className="font-cinzel text-xl text-white tracking-widest mb-2">IRON RING</h3>
                  <p className="font-inter text-xs text-white/50">Absolute anonymity and operational security for elite members.</p>
                </div>
             </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
