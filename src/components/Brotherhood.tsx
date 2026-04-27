import { motion } from 'motion/react';

export default function Brotherhood() {
  return (
    <section className="relative w-full bg-black py-32 flex flex-col items-center overflow-hidden border-t border-white/5">
      
      {/* Background Base */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/80 z-10" />
        <div className="absolute inset-0 bg-[url('https://i.pinimg.com/736x/8a/e3/2f/8ae32f05eb1b1e69b59be7c211fbbe83.jpg')] opacity-20 object-cover mix-blend-luminosity grayscale" />
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10 items-center">
        
        {/* Left: Typography */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-white/40" />
            <span className="font-mono text-white/50 text-[10px] tracking-[0.4em] uppercase">THE INNER CIRCLE</span>
          </div>
          
          <h2 className="font-cinzel font-bold text-white text-4xl md:text-5xl lg:text-7xl tracking-widest leading-[1.1] mb-8">
            ISOLATION IS<br />
            FOR THE WEAK.
          </h2>
          
          <p className="font-inter text-white/60 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
            Your current circle is a reflection of your future net worth. 
            VELIONER drops you into a hyper-competitive, high-performance brotherhood of men and women who refuse to lose.
          </p>

          <div className="flex flex-col gap-4 w-full max-w-sm">
             <div className="flex justify-between items-center border-b border-white/10 pb-3">
               <span className="font-mono text-[10px] text-white/70 tracking-widest">ACTIVE SYNDICATES</span>
               <span className="font-cinzel text-white text-lg">14</span>
             </div>
             <div className="flex justify-between items-center border-b border-white/10 pb-3">
               <span className="font-mono text-[10px] text-white/70 tracking-widest">GLOBAL NODES</span>
               <span className="font-cinzel text-white text-lg">180+</span>
             </div>
             <div className="flex justify-between items-center pb-3">
               <span className="font-mono text-[10px] text-white/70 tracking-widest">CUMULATIVE CAPITAL</span>
               <span className="font-cinzel text-white text-lg">$2.4B+</span>
             </div>
          </div>
        </motion.div>

        {/* Right: Data Visualization / Stats Component */}
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full aspect-square md:aspect-[4/3] border border-white/10 bg-neutral-900 rounded-sm overflow-hidden relative group"
          >
            {/* Ambient inner glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-50 z-10" />

            {/* Faux Data Map Network */}
            <div className="absolute inset-0 z-0 p-8">
              <div className="w-full h-full relative">
                 {/* Connection Lines */}
                 <svg className="absolute inset-0 w-full h-full" overflow="visible">
                   <motion.path 
                     initial={{ pathLength: 0 }}
                     whileInView={{ pathLength: 1 }}
                     transition={{ duration: 2, ease: "easeInOut" }}
                     d="M20,50 C100,150 200,50 300,150 S 400,100 500,200" 
                     stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" 
                   />
                   <motion.path 
                     initial={{ pathLength: 0 }}
                     whileInView={{ pathLength: 1 }}
                     transition={{ duration: 2.5, ease: "easeInOut" }}
                     d="M50,200 C150,100 250,200 350,100 S 450,250 550,150" 
                     stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" 
                   />
                 </svg>

                 {/* Nodes */}
                 {[ {t: '20%', l:'10%'}, {t:'40%', l:'30%'}, {t:'25%', l:'60%'}, {t:'60%', l:'40%'}, {t:'70%', l:'80%'}, {t:'15%', l:'85%'} ].map((pos, i) => (
                   <div 
                     key={i} 
                     className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,1)]"
                     style={{ top: pos.t, left: pos.l }}
                   >
                     <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-50" style={{ animationDuration: '3s', animationDelay: `${i * 0.5}s` }} />
                   </div>
                 ))}
              </div>
            </div>

            {/* Hover overlay UI */}
            <div className="absolute bottom-0 left-0 w-full p-6 bg-black/90 border-t border-white/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20 gpu-accel">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center overflow-hidden">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                </div>
                <div>
                  <h4 className="font-cinzel text-white tracking-widest text-sm">ENCRYPTED COMMS</h4>
                  <p className="font-mono text-white/50 text-[9px] tracking-wider mt-1">SECURE LIVE FEED ESTABLISHED</p>
                </div>
              </div>
            </div>
            
          </motion.div>
        </div>

      </div>
    </section>
  );
}
