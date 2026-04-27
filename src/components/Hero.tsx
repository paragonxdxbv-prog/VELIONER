import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative w-full h-[100vh] min-h-[800px] overflow-hidden bg-black flex flex-col justify-between pt-[150px] pb-12">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="w-full h-full bg-cover bg-center grayscale gpu-accel"
          style={{ backgroundImage: 'url("https://i.pinimg.com/1200x/0e/71/0f/0e710f5ecd839248ec87301b9d54ab63.jpg")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-transparent" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-6 lg:px-12 flex-1 flex flex-col items-center justify-center">
        
        {/* Top minimal label */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="w-12 h-px bg-white/30" />
          <span className="font-mono text-white/50 text-[10px] tracking-[0.4em] uppercase">
            [ SYSTEM IDENTIFICATION: V-PROTOCOL ]
          </span>
          <div className="w-12 h-px bg-white/30" />
        </motion.div>

        {/* Huge Cinematic Title */}
        <div className="flex flex-col items-center justify-center text-center">
           <div className="overflow-hidden">
             <motion.h1 
               initial={{ y: 100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
               className="font-cinzel text-white leading-none tracking-widest text-[50px] sm:text-[80px] md:text-[120px] lg:text-[150px] font-bold drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
             >
               ABSOLUTE
             </motion.h1>
           </div>
           <div className="overflow-hidden -mt-4">
             <motion.h1 
               initial={{ y: 100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
               className="font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-white/20 via-white to-white/20 leading-[1.1] tracking-[0.2em] text-[40px] sm:text-[70px] md:text-[100px] lg:text-[130px] font-light"
             >
               DOMINANT
             </motion.h1>
           </div>
        </div>

        {/* Minimal Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-inter text-white/50 text-sm md:text-base max-w-xl text-center mt-12 leading-relaxed"
        >
          VELIONER is the tactical apex for those who demand total control over their material and digital reality. We build empires while the world sleeps.
        </motion.p>
      </div>

      {/* Bottom Information Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="relative z-10 w-full max-w-[1920px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6 mt-12 border-t border-white/10 pt-6"
      >
         <div className="flex flex-col items-center md:items-start">
           <span className="font-mono text-white/40 text-[9px] tracking-widest uppercase mb-1">GLOBAL ASSETS</span>
           <span className="font-cinzel text-white text-sm tracking-widest">$2.4B+ DEPLOYED</span>
         </div>

         <div className="flex flex-col items-center md:items-end">
           <span className="font-mono text-white/40 text-[9px] tracking-widest uppercase mb-1">COORDINATES</span>
           <span className="font-cinzel text-white text-sm tracking-widest">47°22'09.4"N 8°32'24.8"E</span>
         </div>
      </motion.div>

    </section>
  );
}
