import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function CinematicShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const yText = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="relative w-full h-[120vh] min-h-[900px] overflow-hidden bg-black flex flex-col justify-center items-center group">
      
      {/* Massive Cinematic Image */}
      <motion.div 
        style={{ scale }}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      >
        {/* We use one of the very cinematic images, like the private jet wings or the mansion / empire */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center duration-[3s] opacity-60 group-hover:opacity-80 gpu-accel"
          style={{ backgroundImage: 'url("https://i.pinimg.com/1200x/fb/3d/5a/fb3d5a912970bdb687bd83cb7a46a2e5.jpg")' }}
        />
        {/* Vignettes and overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80" />
      </motion.div>

      {/* Floating typography linked to scroll */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-6 h-full flex flex-col justify-center items-center pointer-events-none">
        
        <motion.div style={{ y: yText }} className="flex flex-col items-center">
          
          <div className="flex gap-4 items-center mb-8">
            <div className="w-12 h-px bg-white/30" />
            <span className="font-mono text-white/50 text-[10px] tracking-[0.4em] uppercase">
              The Reality Distortion Field
            </span>
            <div className="w-12 h-px bg-white/30" />
          </div>

          <h2 className="font-cinzel text-center text-white text-[50px] sm:text-[80px] md:text-[120px] lg:text-[160px] font-bold tracking-tight leading-[0.8] mix-blend-overlay opacity-90 drop-shadow-[0_0_50px_rgba(255,255,255,0.1)]">
            ARCHITECT
            <br />
            YOUR FATE
          </h2>

          <div className="mt-16 w-[1px] h-32 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>

      </div>
      
    </section>
  );
}
