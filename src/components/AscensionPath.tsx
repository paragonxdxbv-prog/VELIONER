import { motion } from 'motion/react';

const steps = [
  { step: '01', title: 'DISCONNECT', desc: 'Sever ties with average inputs. Remove distractions, low-signal connections, and mainstream consumption.' },
  { step: '02', title: 'RECALIBRATE', desc: 'Initialize the new framework. Physical optimization, mental hardening, and strategic baseline establishment.' },
  { step: '03', title: 'DEPLOY', desc: 'Aggressive execution of asymmetrical bets. Capitalize on gaps while maintaining absolute operational security.' },
  { step: '04', title: 'DOMINATE', desc: 'Scale the empire. Absorb resources, expand the territory, and mentor the next echelon.' }
];

export default function AscensionPath() {
  return (
    <section className="relative w-full bg-black py-32 flex flex-col items-center overflow-hidden border-t border-white/5">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none z-0">
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 w-full flex flex-col items-start relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="mb-20 max-w-3xl"
        >
          <span className="font-mono text-white/50 text-[10px] tracking-[0.5em] uppercase mb-4 block">
            [ THE TRAJECTORY ]
          </span>
          <h2 className="font-cinzel font-bold text-white text-3xl md:text-5xl lg:text-7xl tracking-widest leading-[1.1] mb-6">
            ASCENSION<br/>PATH
          </h2>
          <p className="font-inter text-white/50 text-sm md:text-base leading-relaxed">
            The path is linear and unforgiving. Step out of line and you return to the base. 
            Commit to the trajectory and the outcome is mathematically guaranteed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full relative">
          
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[40px] left-0 w-full h-px bg-white/10 z-0" />

          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative z-10 flex flex-col gap-6"
            >
              <div className="w-20 h-20 bg-neutral-900 border border-white/20 flex items-center justify-center rounded-full text-white/80 font-cinzel text-2xl tracking-widest relative">
                {item.step}
                {/* Glow ring */}
                <div className="absolute inset-0 border border-white/0 rounded-full hover:border-white/50 hover:bg-white/5 transition-all duration-300 gpu-accel" />
              </div>

              <div>
                <h3 className="font-cinzel text-xl text-white tracking-widest mb-3">{item.title}</h3>
                <p className="font-inter text-sm text-white/50 leading-relaxed max-w-xs">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
