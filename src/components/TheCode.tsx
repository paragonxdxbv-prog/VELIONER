import { motion } from 'motion/react';

const codes = [
  { num: 'I', text: 'Accept absolute responsibility for every metric in your life.' },
  { num: 'II', text: 'Operate in silence. Let the compounding results speak.' },
  { num: 'III', text: 'Extract maximum leverage from every second of your timeline.' },
  { num: 'IV', text: 'Seek out the friction. Comfort is the architecture of failure.' },
];

export default function TheCode() {
  return (
    <section className="relative w-full bg-black py-32 flex flex-col items-center overflow-hidden border-t border-white/5">
      
      <div className="absolute inset-0 pointer-events-none z-0">
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 w-full flex flex-col items-center relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mb-16"
        >
          <span className="font-mono text-white/50 text-[10px] tracking-[0.5em] uppercase mb-4 block">
            [ INTERNAL MANIFESTO ]
          </span>
          <h2 className="font-cinzel font-bold text-white text-3xl md:text-5xl lg:text-7xl tracking-widest leading-[1.1] mb-6">
            THE CODE
          </h2>
          <p className="font-inter text-white/50 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            We follow strict internal parameters. 
            There are no suggestions, only requirements for operations at the highest echelon.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6 w-full max-w-4xl">
          {codes.map((code, i) => (
            <motion.div
              key={code.num}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="flex items-start md:items-center p-6 md:p-8 bg-neutral-900 border border-white/10 gap-6 md:gap-12 group hover:border-white/30 transition-colors duration-500 gpu-accel"
            >
              <span className="font-cinzel text-white/40 text-4xl md:text-5xl group-hover:text-white transition-colors duration-500 w-16 text-center">
                {code.num}
              </span>
              <div className="flex-1">
                <p className="font-inter text-white/80 text-lg md:text-2xl leading-relaxed">
                  {code.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
