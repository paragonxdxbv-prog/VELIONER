import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionTitle } from './ui/SectionTitle';

const faqs = [
  {q: "Is VELIONER for beginners?", a: "Yes. Most of our most successful members started with zero knowledge of investing, crypto or business. The program is designed to take you from complete beginner to financially literate and actively building within 90 days."},
  {q: "How much time do I need per week?", a: "Minimum 5 hours per week to get results. The more you put in, the faster you elevate. Our fastest members went from $0 to financial freedom in 14 months — they put in 3-4 hours daily."},
  {q: "Is the crypto content still relevant in 2026?", a: "Updated monthly. Our crypto team tracks market changes in real time and updates all content accordingly. You will always have the most current strategies."},
  {q: "What makes VELIONER different from YouTube?", a: "YouTube gives you information. VELIONER gives you transformation. The difference is accountability, community, live coaching, and a system that works together."},
  {q: "Can I cancel anytime?", a: "Yes. No contracts. No cancellation fees. Cancel in 2 clicks from your dashboard. We have a 14-day money-back guarantee — no questions asked."},
  {q: "Is this available in my country?", a: "VELIONER is available in 180+ countries. The content is in English. Community members from 180+ countries available to connect with."},
  {q: "Do I need money to start investing?", a: "No. We teach you how to build the capital first. Many members started with $50-$100 and built from there using our strategy."},
  {q: "What if I don't see results?", a: "14-day money back guarantee, no questions. But more importantly — 91% of members report measurable improvement within 60 days. The 9% who don't — didn't do the work."}
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="w-full bg-white text-black py-24 px-6 lg:px-16 flex flex-col items-center relative z-10">
      
      <div className="max-w-[1400px] w-full flex flex-col md:flex-row gap-16 lg:gap-24">
        
        {/* Left Side */}
        <div className="w-full md:w-[35%] flex flex-col">
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-black text-[10px] tracking-widest uppercase mb-6"
           >
            [ QUESTIONS ]
           </motion.div>
           <h2 className="font-cinzel text-black text-[28px] md:text-[36px] tracking-widest mb-4">
             Everything you need to know.
           </h2>
           <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.2 }}
            className="font-inter text-[#666] italic text-[13px] md:text-[14px] mb-12"
           >
             Before you decide to join.
           </motion.p>

           <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
           >
             <p className="font-inter text-black text-sm mb-4">Still have questions?</p>
             <button className="border border-black text-black font-cinzel font-bold text-[12px] px-6 py-3 rounded-[2px] transition-all hover:bg-black hover:text-white tracking-wider">
               MESSAGE US
             </button>
           </motion.div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-[65%] flex flex-col">
          {faqs.map((faq, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-10%" }}
               transition={{ duration: 0.4, delay: i * 0.1 }}
               className={`border-b border-black/10 ${openIdx === i ? 'border-l-2 border-l-black' : 'border-l-2 border-l-transparent hover:border-l-black/30'} transition-all`}
             >
               <div 
                 className="py-6 px-4 flex justify-between items-center cursor-pointer group"
                 onClick={() => setOpenIdx(openIdx === i ? null : i)}
               >
                 <span className={`font-inter text-[15px] transition-colors ${openIdx === i ? 'text-black' : 'text-black/80 group-hover:text-black font-semibold'}`}>
                   {faq.q}
                 </span>
                 <motion.div
                    animate={{ rotate: openIdx === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                 >
                   <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-black"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                 </motion.div>
               </div>
               <AnimatePresence>
                 {openIdx === i && (
                   <motion.div
                     initial={{ height: 0, opacity: 0 }}
                     animate={{ height: "auto", opacity: 1 }}
                     exit={{ height: 0, opacity: 0 }}
                     transition={{ duration: 0.4, ease: "easeOut" }}
                   >
                     <p className="font-inter text-black/70 text-[14px] leading-[1.8] pb-6 px-4">
                       {faq.a}
                     </p>
                   </motion.div>
                 )}
               </AnimatePresence>
             </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
