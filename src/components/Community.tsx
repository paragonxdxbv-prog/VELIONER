import { motion } from 'motion/react';
import Stat from './ui/StatCard';

export default function Community() {
  return (
    <section className="w-full bg-[#050400] py-24 px-6 lg:px-16 flex flex-col items-center relative z-10">
      
      <div className="font-mono text-white text-[10px] tracking-widest uppercase mb-6 text-center">
        [ THE VELIONER COMMUNITY ]
      </div>

      <h2 className="font-cinzel text-white text-3xl md:text-5xl mb-4 text-center">
        50,000 people chose different.
      </h2>
      
      <p className="font-inter text-[#666] italic text-[15px] mb-20 text-center max-w-lg">
        Join the fastest growing mindset community in the world.
      </p>

      {/* 6 STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-[1200px] mb-24">
        <CommunityStat delay={0.1} end={50000} suffix="+" label="Members worldwide" />
        <CommunityStat delay={0.2} end={2.4} isFloat prefix="$" suffix="M+" label="Tracked member portfolio growth" />
        <CommunityStat delay={0.3} end={180} suffix="+" label="Countries represented" />
        <CommunityStat delay={0.4} end={3847} suffix="" label="Members financially free" />
        <CommunityStat delay={0.5} end={91} suffix="%" label="Report major life improvement" />
        <CommunityStat delay={0.6} end={4.9} isFloat suffix="" label="Average member rating" />
      </div>

      <div className="font-inter text-[#666] text-sm text-center mb-8">JOIN US ON:</div>
      
      <div className="flex flex-wrap justify-center gap-4 max-w-[1200px]">
         <PlatformCard delay={0.1} name="Discord" count="84,293" icon="" />
         <PlatformCard delay={0.2} name="Telegram" count="32,847" icon="️" />
         <PlatformCard delay={0.3} name="Twitter / X" count="241K" icon="" />
         <PlatformCard delay={0.4} name="YouTube" count="54.5K" icon="▶️" />
         <PlatformCard delay={0.5} name="Reddit" count="12,847" icon="" />
      </div>

    </section>
  );
}

function CommunityStat({ end, suffix, prefix, label, isFloat, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay }}
      className="bg-black border-t border-white px-8 py-10 flex flex-col items-center justify-center text-center group hover:bg-[#0f0c00] transition-colors"
    >
      <Stat end={end} prefix={prefix} suffix={suffix} label="" isFloat={isFloat} />
      <div className="font-inter text-[#666] text-sm uppercase tracking-wide mt-2">
        {label}
      </div>
    </motion.div>
  );
}

function PlatformCard({ name, count, icon, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, delay }}
      className="bg-black border border-white/5 rounded-[2px] px-6 py-4 flex items-center gap-4 hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all group cursor-pointer min-w-[200px]"
    >
      <div className="text-2xl  group-hover:-0 transition-all">{icon}</div>
      <div className="flex flex-col">
        <span className="font-cinzel text-white text-[14px]">{name}</span>
        <span className="font-mono text-[#666] text-[10px]">{count} members</span>
      </div>
    </motion.div>
  );
}
