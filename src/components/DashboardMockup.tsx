import { motion } from 'motion/react';

export default function DashboardMockup() {
  return (
    <section className="w-full bg-black py-24 px-6 lg:px-16 flex flex-col items-center relative z-10 overflow-hidden">
      
      <div className="font-mono text-white text-[10px] tracking-widest uppercase mb-6">
        [ VELIONER WEALTH TRACKER ]
      </div>

      <h2 className="font-cinzel text-white text-3xl md:text-5xl mb-4 text-center">
        Track your ascension.
      </h2>
      
      <p className="font-inter text-[#666] italic text-[15px] mb-16 text-center">
        Members-only financial dashboard.
      </p>

      {/* Mockup Container */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[1200px] bg-[#080808] border border-white/20 rounded-lg p-6 md:p-8 flex flex-col lg:flex-row gap-8 relative shadow-[0_0_50px_rgba(255,255,255,0.05)]"
        style={{
          animation: 'float-up-down-slow 5s ease-in-out infinite'
        }}
      >
        {/* LEFT PANEL */}
        <div className="w-full lg:w-[35%] flex flex-col relative z-10">
          <div className="font-mono text-white text-[11px] tracking-widest mb-6">PORTFOLIO OVERVIEW</div>
          
          <div className="flex flex-col mb-8">
            <span className="font-mono text-white text-4xl mb-2">$94,284.50</span>
            <span className="font-inter text-white text-[12px] uppercase tracking-wider">+12.4% this month</span>
          </div>

          {/* Simple CSS Donut */}
          <div className="flex items-center gap-6 mb-8">
            <div className="relative w-24 h-24 rounded-full flex items-center justify-center p-3">
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#222" strokeWidth="12" />
                <motion.circle 
                   initial={{ strokeDasharray: "0, 251.2" }}
                   whileInView={{ strokeDasharray: "113, 251.2" }} /* 45% */
                   viewport={{ once: true }}
                   transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                   cx="50" cy="50" r="40" fill="none" stroke="#ffffff" strokeWidth="12" 
                />
                <motion.circle 
                   initial={{ strokeDasharray: "0, 251.2", strokeDashoffset: "-113" }}
                   whileInView={{ strokeDasharray: "75, 251.2", strokeDashoffset: "-113" }} /* 30% */
                   viewport={{ once: true }}
                   transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                   cx="50" cy="50" r="40" fill="none" stroke="#fff" strokeWidth="12" 
                />
              </svg>
              <div className="w-12 h-12 bg-[#080808] rounded-full z-10 shadow-inner" />
            </div>
            <div className="flex flex-col gap-2 font-inter text-[12px] text-[#666]">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-white"/> 45% Crypto</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-white"/> 30% Stocks</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#222]"/> 25% Cash</div>
            </div>
          </div>

          <div className="flex flex-col gap-4 font-mono text-[12px]">
             <div className="flex justify-between items-center bg-[#111] p-3 rounded-[2px]">
               <span className="text-white/60">BTC</span>
               <span className="text-white">$42,180</span>
               <span className="text-white">+8.2%</span>
             </div>
             <div className="flex justify-between items-center bg-[#111] p-3 rounded-[2px]">
               <span className="text-white/60">ETH</span>
               <span className="text-white">$18,420</span>
               <span className="text-white">+15.4%</span>
             </div>
             <div className="flex justify-between items-center bg-[#111] p-3 rounded-[2px]">
               <span className="text-white/60">SOL</span>
               <span className="text-white">$12,890</span>
               <span className="text-white">+24.1%</span>
             </div>
          </div>

        </div>

        {/* CENTER PANEL */}
        <div className="w-full lg:w-[40%] flex flex-col relative z-10 lg:border-l border-white/5 pl-0 lg:pl-8">
           <div className="font-mono text-white text-[11px] tracking-widest mb-6">PORTFOLIO GROWTH</div>
           <div className="flex-grow w-full bg-[#111] rounded-[2px] border border-white/5 relative p-4 flex flex-col justify-end">
              <svg viewBox="0 0 400 200" className="w-full h-full absolute inset-0 preserve-aspect-none" preserveAspectRatio="none">
                 <path d="M 0 180 Q 50 170 100 150 T 200 100 T 300 60 T 400 20" fill="none" stroke="#222" strokeWidth="2" />
                 <motion.path 
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    d="M 0 180 Q 50 170 100 150 T 200 100 T 300 60 T 400 20" 
                    fill="none" 
                    stroke="#ffffff" 
                    strokeWidth="3" 
                 />
                 <circle cx="100" cy="150" r="4" fill="#ffffff" />
                 <circle cx="200" cy="100" r="4" fill="#ffffff" />
                 <circle cx="300" cy="60" r="4" fill="#ffffff" />
                 <circle cx="400" cy="20" r="4" fill="#fff" />
              </svg>
              <div className="flex justify-between font-mono text-[9px] text-[#666] relative z-20 w-full mt-auto">
                 <span>JAN</span>
                 <span>FEB</span>
                 <span>MAR</span>
                 <span>APR</span>
                 <span>MAY</span>
                 <span>JUN</span>
              </div>
           </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-full lg:w-[25%] flex flex-col relative z-10 lg:border-l border-white/5 pl-0 lg:pl-8">
           <div className="font-mono text-white text-[11px] tracking-widest mb-6">RECENT WINS</div>
           
           <div className="flex flex-col gap-4 flex-grow">
              <div className="bg-[#111] border-l-2 border-white p-4 rounded-r-[2px] flex flex-col gap-1">
                 <span className="font-cinzel text-white text-[14px]"> SOL +24.1%</span>
                 <span className="font-mono text-[#666] text-[10px]">Today, 14:23</span>
              </div>
              <div className="bg-[#111] border-l-2 border-white/20 hover:border-white transition-colors p-4 rounded-r-[2px] flex flex-col gap-1">
                 <span className="font-cinzel text-white text-[14px]">₿ BTC Breakout</span>
                 <span className="font-mono text-[#666] text-[10px]">Yesterday, 09:12</span>
              </div>
              <div className="bg-[#111] border-l-2 border-white/20 hover:border-white transition-colors p-4 rounded-r-[2px] flex flex-col gap-1">
                 <span className="font-cinzel text-white text-[14px]"> AAPL +3.2%</span>
                 <span className="font-mono text-[#666] text-[10px]">Oct 12, 16:45</span>
              </div>
           </div>

           <button className="w-full border border-white text-white font-cinzel text-[12px] font-bold py-3 hover:bg-white hover:text-black transition-colors mt-6 rounded-[2px] tracking-wider">
             VIEW FULL DASHBOARD
           </button>
           <span className="text-[#333] font-mono text-[9px] text-center mt-2">// CONNECT TO REAL FINANCIAL API</span>
        </div>

      </motion.div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float-up-down-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}} />
    </section>
  );
}
