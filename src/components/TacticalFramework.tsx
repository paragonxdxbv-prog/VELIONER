import { motion } from 'motion/react';

const tactics = [
  { id: '01', title: "RAPID DEPLOYMENT", desc: "Speed is a weapon. We execute ideas while the competition is still planning." },
  { id: '02', title: "ASYMMETRIC ADVANTAGE", desc: "Finding and exploiting the gaps in the market where maximum leverage can be applied." },
  { id: '03', title: "ABSOLUTE PRECISION", desc: "No wasted movement. Every action is calculated, measured, and optimized for impact." },
];

export default function TacticalFramework() {
  return (
    <section className="relative w-full bg-black py-32 flex flex-col items-center overflow-hidden border-t border-white/5">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 w-full flex flex-col lg:flex-row gap-16 relative z-10 items-center">
        
        {/* Left Typography */}
        <div className="flex-1 flex flex-col items-start w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-white/50 text-[10px] tracking-[0.4em] uppercase mb-4 block">
              [ THE ARCHITECTURE ]
            </span>
            <h2 className="font-cinzel font-bold text-white text-4xl md:text-5xl lg:text-7xl tracking-widest leading-[1.1] mb-6">
              TACTICAL<br/>FRAMEWORK
            </h2>
            <p className="font-inter text-white/50 max-w-lg text-sm md:text-base leading-relaxed mb-12">
              We do not rely on motivation. We rely on unyielding systems. 
              The framework dictates the outcome before the sequence is even initiated.
            </p>
          </motion.div>
        </div>

        {/* Right Execution Sequence */}
        <div className="flex-1 w-full max-w-2xl flex flex-col gap-6">
          {tactics.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group border border-white/10 bg-black p-8 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/5 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/20 group-hover:bg-white transition-colors duration-500" />
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
                <span className="font-cinzel text-white/40 text-3xl md:text-5xl group-hover:text-white transition-colors duration-300">
                  {item.id}
                </span>
                <div>
                  <h3 className="font-cinzel text-white tracking-widest text-xl mb-2">{item.title}</h3>
                  <p className="font-inter text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
