import { useState } from 'react';
import { motion } from 'motion/react';
import { SectionTitle } from './ui/SectionTitle';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className="w-full bg-black py-24 px-6 lg:px-16 flex flex-col items-center relative z-10 overflow-hidden">
      
      <div className="font-mono text-white text-[10px] tracking-widest uppercase mb-6 text-center">
        [ CHOOSE YOUR ASCENT ]
      </div>

      <SectionTitle className="mb-4 text-center">
        Invest in yourself.
      </SectionTitle>
      
      <p className="font-inter text-[#666] italic text-[13px] mb-12 text-center">
        The most important investment you will ever make.
      </p>

      {/* Toggle */}
      <div className="flex items-center gap-4 mb-16 select-none relative">
        <span className={`font-cinzel text-[10px] md:text-[12px] transition-colors ${!isAnnual ? 'text-white' : 'text-[#666]'}`}>MONTHLY</span>
        <div 
          className="w-16 h-8 rounded-full border border-white/40 flex items-center p-1 cursor-pointer overflow-hidden shadow-inner bg-black"
          onClick={() => setIsAnnual(!isAnnual)}
        >
          <motion.div 
             className="w-6 h-6 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
             animate={{ x: isAnnual ? 32 : 0 }}
             transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        </div>
        <span className={`font-cinzel text-[10px] md:text-[12px] transition-colors ${isAnnual ? 'text-white' : 'text-[#666]'}`}>ANNUAL</span>
        
        {/* Save Badge */}
        <div className="absolute -top-6 -right-20 bg-white text-black font-mono font-bold text-[9px] px-2 py-1 rounded-[2px] transform rotate-6">
          SAVE 40%
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-[1200px] items-start">
        
        {/* STARTER */}
        <PricingCard 
          plan="STARTER"
          desc="Begin your ascent."
          price={isAnnual ? 209 : 29}
          period={isAnnual ? "/year" : "/month"}
          billed={isAnnual ? "Billed annually" : "Billed monthly"}
          features={[
            { t: "Full mindset foundation course", y: true },
            { t: "Wealth basics module", y: true },
            { t: "Community Discord access (read-only)", y: true },
            { t: "Weekly live Q&A (watch only)", y: true },
            { t: "Mobile app access", y: true },
            { t: "14-day money back guarantee", y: true },
            { t: "Crypto masterclass", y: false },
            { t: "Personal coaching", y: false },
            { t: "Private community access", y: false },
          ]}
          btnText="BEGIN ASCENT"
          btnType="outline"
          delay={0.1}
        />

        {/* ELITE */}
        <PricingCard 
          plan="ELITE"
          isGold
          desc="Everything in Starter PLUS:"
          price={isAnnual ? 569 : 79}
          period={isAnnual ? "/year" : "/month"}
          billed={isAnnual ? "Billed annually" : "Billed monthly"}
          features={[
            { t: "Complete crypto masterclass", y: true },
            { t: "Business launch program", y: true },
            { t: "Real estate fundamentals", y: true },
            { t: "Full community Discord (all channels)", y: true },
            { t: "Weekly live Q&A (participate + ask)", y: true },
            { t: "Monthly group coaching call", y: true },
            { t: "1-on-1 onboarding session", y: true },
            { t: "Exclusive member drops", y: true },
            { t: "Progress tracking dashboard", y: true },
          ]}
          btnText="JOIN ELITE"
          btnType="gold"
          delay={0.2}
        />

        {/* ULTRA */}
        <PricingCard 
          plan="VELIONER ULTRA"
          desc="Everything in Elite PLUS:"
          price={isAnnual ? 1419 : 197}
          period={isAnnual ? "/year" : "/month"}
          billed={isAnnual ? "Billed annually" : "Billed monthly"}
          features={[
            { t: "Weekly 1-on-1 coaching call", y: true },
            { t: "Direct mentor WhatsApp access", y: true },
            { t: "Personal wealth plan creation", y: true },
            { t: "Investment review every quarter", y: true },
            { t: "Dedicated accountability partner", y: true },
            { t: "First access to all new content", y: true },
            { t: "In-person event invitations", y: true },
            { t: "Inner circle community access", y: true },
            { t: "ULTRA badge and status", y: true },
          ]}
          btnText="JOIN ULTRA"
          btnType="outline"
          delay={0.3}
        />

      </div>

      <div className="mt-16 flex flex-col items-center gap-2 font-inter text-[#666] text-xs">
        <p>All plans include 14-day money-back guarantee.</p>
        <p>Cancel anytime. No contracts.</p>
        <div className="flex items-center gap-2 mt-2">
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-white/60">256-bit SSL encryption</span>
        </div>
      </div>

    </section>
  );
}

function PricingCard({ plan, desc, price, period, billed, features, btnText, btnType, isGold, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay }}
      className={`relative w-full flex flex-col p-8 rounded-[4px] card-glow ${
        isGold ? 'bg-neutral-900 border border-white/40 shadow-[0_0_40px_rgba(255,255,255,0.15)] lg:-translate-y-4' : 'bg-black border border-white/10'
      }`}
    >
      {isGold && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black font-mono font-bold text-[10px] px-3 py-1 rounded-[2px] tracking-widest whitespace-nowrap">
          MOST POPULAR
        </div>
      )}

      <h3 className={`font-cinzel text-lg tracking-widest mb-1 ${isGold ? 'text-white' : 'text-white'}`}>{plan}</h3>
      <p className="font-inter italic text-[#666] text-sm mb-6">{desc}</p>
      
      <div className="flex items-end gap-1 mb-2">
        <motion.span 
          key={price}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`font-mono text-5xl ${(isGold && price < 1000) ? 'text-white' : 'text-white'}`}
        >
          ${price.toLocaleString()}
        </motion.span>
        <span className="font-inter text-[#666] text-sm pb-1">{period}</span>
      </div>
      <div className="font-inter text-[#666] text-[10px] uppercase tracking-wider mb-8">{billed}</div>

      <div className="w-full h-px bg-white/10 mb-8" />

      <ul className="flex flex-col gap-4 flex-grow mb-10">
        {features.map((f: any, idx: number) => (
          <li key={idx} className="flex items-start gap-3">
            {f.y ? (
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white shrink-0"><path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#444] shrink-0"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            )}
            <span className={`font-inter text-sm ${f.y ? 'text-white/80' : 'text-[#555] line-through'}`}>{f.t}</span>
          </li>
        ))}
      </ul>

      {btnType === 'gold' ? (
        <button className="w-full bg-white text-black font-cinzel font-bold text-[14px] px-8 py-4 rounded-[2px] transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,255,255,0.7)] tracking-widest mt-auto">
          {btnText}
        </button>
      ) : (
        <button className="w-full border border-white/20 bg-transparent text-white font-cinzel font-bold text-[14px] px-8 py-4 rounded-[2px] transition-all hover:border-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] tracking-widest mt-auto">
          {btnText}
        </button>
      )}

    </motion.div>
  );
}
