import { motion } from 'motion/react';

export default function DigitalEmpire() {
  return (
    <section className="relative w-full bg-black py-32 flex flex-col items-center overflow-hidden border-t border-white/5">
      
      {/* Visual background */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale gpu-accel opacity-50"
          style={{ backgroundImage: 'url("https://i.pinimg.com/1200x/fb/3d/5a/fb3d5a912970bdb687bd83cb7a46a2e5.jpg")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-black" />
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 w-full flex flex-col items-center justify-center relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="bg-black/80 border border-white/10 p-12 lg:p-20 w-full max-w-6xl flex flex-col md:flex-row items-center gap-12 gpu-accel"
        >
           <div className="flex-1 flex flex-col">
             <span className="font-mono text-white/50 text-[10px] tracking-[0.4em] uppercase mb-4">
               [ CONSTRUCT THE APEX ]
             </span>
             <h2 className="font-cinzel font-bold text-white text-3xl md:text-5xl lg:text-6xl tracking-widest leading-[1.1] mb-6">
               DIGITAL<br/>EMPIRE
             </h2>
             <p className="font-inter text-white/60 text-sm md:text-base leading-relaxed mb-8 max-w-md">
               The modern conqueror builds not with stone, but with code, media, and unassailable digital infrastructure. We hold the keys to limitless scalable leverage.
             </p>
             <button className="self-start relative group overflow-hidden bg-white text-black font-cinzel font-bold text-[12px] px-8 py-4 tracking-[0.2em]">
               <span className="relative z-10">INITIATE EXPANSION</span>
               <div className="absolute inset-0 bg-neutral-200 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
             </button>
           </div>
           
           <div className="flex-1 grid grid-cols-2 gap-4 w-full">
              {[ { l: "NODES ONLINE", v: "15,482" }, { l: "THROUGHPUT", v: "84.2 TB/s" }, { l: "ASSET CLASS", v: "S-TIER" }, { l: "SECURITY", v: "QUANTUM" } ].map((stat, i) => (
                <div key={i} className="border border-white/10 bg-black/40 p-6 flex flex-col justify-center items-center text-center">
                  <span className="font-cinzel text-white text-2xl mb-2">{stat.v}</span>
                  <span className="font-mono text-white/40 text-[9px] tracking-widest uppercase">{stat.l}</span>
                </div>
              ))}
           </div>
        </motion.div>

      </div>
    </section>
  );
}
