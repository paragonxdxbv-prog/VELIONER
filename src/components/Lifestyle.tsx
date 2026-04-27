import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Lifestyle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section ref={containerRef} className="relative w-full bg-black py-32 flex flex-col items-center overflow-hidden">
      
      <div className="absolute inset-0 pointer-events-none">
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 w-full flex flex-col gap-32 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          <span className="font-mono text-white/50 text-[10px] tracking-[0.4em] uppercase mb-6">Velioner Standard</span>
          <h2 className="font-cinzel font-bold text-white text-4xl md:text-6xl lg:text-8xl tracking-widest leading-[1.1]">
            UNCOMPROMISING
            <br />
            EXCELLENCE
          </h2>
          <div className="w-[1px] h-24 bg-gradient-to-b from-white to-transparent mt-12" />
        </motion.div>

        {/* Cinematic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          <motion.div style={{ y: y1 }} className="flex flex-col gap-6 transform-gpu">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 group bg-neutral-900">
              <div className="absolute inset-0 bg-black/40 z-10 transition-colors duration-700 group-hover:bg-transparent" />
              <img loading="lazy" src="https://i.pinimg.com/1200x/87/cf/50/87cf50dc2cb71c13763505fc3af1de46.jpg" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 will-change-transform" alt="Empire" />
              <div className="absolute bottom-8 left-8 z-20 overflow-hidden">
                <span className="block font-cinzel text-white text-xl md:text-3xl tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-100">EMPIRE</span>
              </div>
            </div>
          </motion.div>

          <motion.div style={{ y: y2 }} className="flex flex-col gap-6 md:mt-48 transform-gpu">
            <div className="relative aspect-[4/5] w-[80%] ml-auto overflow-hidden border border-white/10 group bg-neutral-900">
              <div className="absolute inset-0 bg-black/40 z-10 transition-colors duration-700 group-hover:bg-transparent" />
              <img loading="lazy" src="https://i.pinimg.com/736x/9f/96/50/9f9650b462f4b688aeb1b443b067bb46.jpg" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 will-change-transform" alt="Freedom" />
              <div className="absolute bottom-8 left-8 z-20 overflow-hidden">
                <span className="block font-cinzel text-white text-xl md:text-3xl tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-100">FREEDOM</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Secondary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mt-16">
          {[
            { src: "https://i.pinimg.com/736x/04/d9/f0/04d9f01b76bf31ccebccc04e1e12b21d.jpg", title: "ASSETS" },
            { src: "https://i.pinimg.com/736x/db/5b/06/db5b068f85d7bc15bc6f24ee4b3ef463.jpg", title: "TIME" },
            { src: "https://i.pinimg.com/1200x/ed/ac/b6/edacb690c5b6c14931321df69a4a257b.jpg", title: "POWER" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="relative aspect-[3/4] overflow-hidden border border-white/10 group bg-neutral-900"
            >
              <div className="absolute inset-0 bg-black/40 z-10 transition-colors duration-500 group-hover:bg-transparent" />
              <img loading="lazy" src={item.src} className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 will-change-transform" alt={item.title} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <span className="font-cinzel font-bold text-white text-2xl tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity duration-500 drop-shadow-lg">{item.title}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
