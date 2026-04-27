import { motion } from 'motion/react';
import { useRef } from 'react';

const galleryItems = [
  { src: "https://i.pinimg.com/1200x/fb/3d/5a/fb3d5a912970bdb687bd83cb7a46a2e5.jpg", title: "SYSTEMS", metric: "NODE 01", val: "ACTIVE" },
  { src: "https://i.pinimg.com/736x/75/8d/52/758d520ffcd731d8a6af0fdcd0171872.jpg", title: "NETWORK", metric: "NODE 02", val: "SYNCED" },
  { src: "https://i.pinimg.com/736x/4f/ab/f4/4fabf4fc9c8e80be4f509ee39c080cc0.jpg", title: "TACTICS", metric: "NODE 03", val: "DEPLOYED" },
  { src: "https://i.pinimg.com/736x/a0/78/b5/a078b50c9cefdc3e8b18fdd3f87565f9.jpg", title: "EXECUTION", metric: "NODE 04", val: "LETHAL" },
  { src: "https://i.pinimg.com/1200x/1d/6a/50/1d6a509bf2f0e164f4dd207cf364d753.jpg", title: "FRAMEWORK", metric: "NODE 05", val: "ONLINE" },
  { src: "https://i.pinimg.com/1200x/87/cf/50/87cf50dc2cb71c13763505fc3af1de46.jpg", title: "EMPIRE", metric: "ASSET 04", val: "$24.5M" },
  { src: "https://i.pinimg.com/736x/04/d9/f0/04d9f01b76bf31ccebccc04e1e12b21d.jpg", title: "ASSETS", metric: "ASSET 03", val: "UNBOUND" },
  { src: "https://i.pinimg.com/736x/b2/3a/f2/b23af2f85b58bd495a907daacd8a7910.jpg", title: "PERFORMANCE", metric: "ASSET 08", val: "PEAK" },
  { src: "https://i.pinimg.com/736x/54/07/18/5407186c7f52a4cecddd380249c86ce0.jpg", title: "REWARDS", metric: "ASSET 06", val: "CLAIMED" },
  { src: "https://i.pinimg.com/736x/db/5b/06/db5b068f85d7bc15bc6f24ee4b3ef463.jpg", title: "TIME", metric: "ASSET 01", val: "+24H" },
  { src: "https://i.pinimg.com/1200x/ed/ac/b6/edacb690c5b6c14931321df69a4a257b.jpg", title: "POWER", metric: "ASSET 02", val: "INFINITE" },
  { src: "https://i.pinimg.com/736x/9f/96/50/9f9650b462f4b688aeb1b443b067bb46.jpg", title: "FREEDOM", metric: "ASSET 05", val: "SECURE" },
  { src: "https://images.hdqwalls.com/wallpapers/chess-monochrome-fc.jpg", title: "STRATEGY", metric: "NODE 06", val: "CALCULATED" },
  { src: "https://i.pinimg.com/736x/62/5f/df/625fdfb0e5ea6b1f43dda1b77720a38a.jpg", title: "VISION", metric: "NODE 07", val: "FOCUSED" },
  { src: "https://i.pinimg.com/1200x/ed/82/e7/ed82e7a7892a1987a0fadd4c036f8d9f.jpg", title: "DOMINANCE", metric: "NODE 08", val: "ABSOLUTE" },
  { src: "https://i.pinimg.com/736x/97/1f/28/971f28f77f2475dc094930f6a54150eb.jpg", title: "DISCIPLINE", metric: "NODE 09", val: "UNBREAKABLE" },
  { src: "https://i.pinimg.com/736x/19/18/cf/1918cfb20836d8244b2f0efcd8ab47ed.jpg", title: "MOMENTUM", metric: "NODE 10", val: "UNSTOPPABLE" },
  { src: "https://i.pinimg.com/1200x/8a/50/23/8a5023cc3bae6508daf3e94a9caad757.jpg", title: "AURA", metric: "NODE 11", val: "RADIANT" },
  { src: "https://i.pinimg.com/736x/2f/9c/5b/2f9c5b27cc16bfe6d38a00f9873e0cfa.jpg", title: "VELOCITY", metric: "NODE 12", val: "MAXIMUM" },
  { src: "https://i.pinimg.com/736x/9e/25/c6/9e25c693919a3b8be0eeba445d278d90.jpg", title: "STRUCTURE", metric: "NODE 13", val: "SOLID" },
  { src: "https://i.pinimg.com/1200x/b7/dc/69/b7dc69487f1bfb4c6b49af83bc79c394.jpg", title: "CLARITY", metric: "NODE 14", val: "LUCID" },
  { src: "https://i.pinimg.com/736x/0f/ff/f5/0ffff5571dc2c6c8689e41f37f6b0d3a.jpg", title: "INTENT", metric: "NODE 15", val: "PURE" },
  { src: "https://i.pinimg.com/1200x/0e/71/0f/0e710f5ecd839248ec87301b9d54ab63.jpg", title: "PRECISION", metric: "NODE 16", val: "SURGICAL" },
  { src: "https://i.pinimg.com/1200x/23/38/95/233895ee00b48c8d2962d1b3428f555a.jpg", title: "LEGACY", metric: "NODE 17", val: "ETERNAL" }
];

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} id="gallery" className="relative w-full bg-black py-32 flex flex-col items-center overflow-hidden border-t border-white/5">
      
      <div className="absolute inset-0 pointer-events-none">
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 w-full flex flex-col gap-16 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start w-full leading-[1.1]"
        >
          <span className="font-mono text-white/50 text-[10px] tracking-[0.4em] uppercase mb-4">[ THE VELIONER LIFE ]</span>
          <h2 className="font-cinzel font-bold text-white text-3xl md:text-5xl lg:text-7xl tracking-widest max-w-4xl">
            A DIFFERENT<br />
            ECHELON.
          </h2>
        </motion.div>

        {/* Uniform Grid - ALL SIZES EXACTLY THE SAME */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
          {galleryItems.map((item, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true, margin: "-10%" }}
               transition={{ duration: 0.8, ease: "easeOut", delay: (i % 4) * 0.1 }}
               className="group relative rounded-sm overflow-hidden border border-white/10 bg-neutral-900 flex flex-col justify-end p-5 aspect-square md:aspect-auto h-[350px] md:h-[400px] gpu-accel"
             >
               {/* Background Layer */}
               <div className="absolute inset-0 bg-black/60 z-10 transition-colors duration-700 group-hover:bg-black/20" />
               <img loading="lazy" src={item.src} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100 gpu-accel" alt={item.title} />
               
               {/* Corner ACCENTS */}
               <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/40 z-20" />
               <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/40 z-20" />

               {/* Target Overlay Center */}
               <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                 <div className="w-[100px] h-[100px] border-[0.5px] border-white/30 rounded-full flex items-center justify-center">
                   <div className="w-1 h-1 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,1)]" />
                 </div>
               </div>

               {/* UI overlay */}
               <div className="relative z-30 w-full glass-panel border border-white/10 rounded-sm p-4 bg-black/90 translate-y-[20%] group-hover:translate-y-0 opacity-80 group-hover:opacity-100 transition-all duration-500 gpu-accel">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)] object-cover" />
                      <span className="font-mono text-[8px] sm:text-[9px] tracking-widest text-white/80">{item.metric}</span>
                    </div>
                    <span className="font-mono text-[8px] sm:text-[9px] tracking-widest text-[#666]">VERIFIED</span>
                  </div>
                  <h3 className="font-cinzel text-lg sm:text-xl text-white tracking-wider mb-1 leading-tight">{item.title}</h3>
                  <div className="h-[1px] w-full bg-white/20 mt-3 mb-2" />
                  <div className="flex justify-between items-center font-mono text-[9px] sm:text-[10px] text-white/60">
                    <span>STATUS</span>
                    <span className="text-white bg-white/10 px-2 py-0.5 rounded-sm">{item.val}</span>
                  </div>
               </div>
             </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
