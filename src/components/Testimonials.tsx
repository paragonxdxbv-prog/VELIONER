import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section className="w-full bg-white text-black py-24 px-6 lg:px-16 flex flex-col items-center relative z-10 overflow-hidden">
      
      <div className="max-w-[1400px] mx-auto w-full flex flex-col items-center">
        
        <div className="font-mono text-black text-[10px] tracking-widest uppercase mb-6 text-center">
          [ MEMBER RESULTS ]
        </div>

        <h2 className="font-cinzel text-black text-3xl md:text-5xl mb-4 text-center">
          Real people. Real results.
        </h2>
        
        <p className="font-inter text-[#666] italic text-[15px] mb-20 text-center">
          No actors. No paid testimonials.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-12">
          
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col w-full bg-black border border-black/10 shadow-[0_0_20px_rgba(0,0,0,0.05)] rounded-[2px] overflow-hidden group transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,0,0,0.15)]"
          >
            <div className="w-full relative flex flex-col justify-end overflow-hidden">
              <div className="absolute inset-0 bg-black/5 z-10 transition-colors duration-500 group-hover:bg-transparent" />
              <img loading="lazy" src="https://i.pinimg.com/736x/62/5f/df/625fdfb0e5ea6b1f43dda1b77720a38a.jpg" className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" alt="Member" />
            </div>
            <div className="w-full p-8 md:p-10 flex flex-col justify-start relative bg-black flex-1 border-t border-white/10">
              <span className="font-cinzel text-6xl text-white/10 leading-none absolute top-4 left-4">"</span>
              <p className="font-inter text-[14px] text-white/80 leading-[1.8] mb-8 relative z-10">
                I joined VELIONER with $400 in my account. 18 months later I possess a crypto portfolio of $84,000, a running agency making $8,000/month, and absolute locational freedom in Dubai. Excellence is a standard.
              </p>
              <div className="mt-auto flex flex-col gap-1 items-start">
                <span className="font-cinzel text-white text-sm font-bold tracking-wider uppercase">Alexander M.</span>
                <span className="font-mono text-[#888] text-[10px] tracking-widest mb-4">DUBAI, UAE</span>
                <div className="bg-white/10 border border-white/20 text-white font-mono text-[9px] tracking-widest px-3 py-1.5 rounded-[2px]">
                  +$83,600 NET WORTH
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col w-full bg-black border border-black/10 shadow-[0_0_20px_rgba(0,0,0,0.05)] rounded-[2px] overflow-hidden group transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,0,0,0.15)]"
          >
            <div className="w-full relative flex flex-col justify-end overflow-hidden">
              <div className="absolute inset-0 bg-black/5 z-10 transition-colors duration-500 group-hover:bg-transparent" />
              <img loading="lazy" src="https://i.pinimg.com/736x/97/1f/28/971f28f77f2475dc094930f6a54150eb.jpg" className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" alt="Member" />
            </div>
            <div className="w-full p-8 md:p-10 flex flex-col justify-start relative bg-black flex-1 border-t border-white/10">
              <span className="font-cinzel text-6xl text-white/10 leading-none absolute top-4 left-4">"</span>
              <p className="font-inter text-[14px] text-white/80 leading-[1.8] mb-8 relative z-10">
                The mindset transformation alone is worth 10x. I stopped making excuses and forged my own path. Hit $12k months within 8 months. Pure discipline.
              </p>
              <div className="mt-auto flex flex-col gap-1 items-start">
                <span className="font-cinzel text-white text-sm font-bold tracking-wider uppercase">Christian V.</span>
                <span className="font-mono text-[#888] text-[10px] tracking-widest mb-4">LONDON, UK</span>
                <div className="bg-white/10 border border-white/20 text-white font-mono text-[9px] tracking-widest px-3 py-1.5 rounded-[2px]">
                  $12K/MO AGENCY
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col w-full bg-black border border-black/10 shadow-[0_0_20px_rgba(0,0,0,0.05)] rounded-[2px] overflow-hidden group transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,0,0,0.15)]"
          >
            <div className="w-full relative flex flex-col justify-end overflow-hidden">
              <div className="absolute inset-0 bg-black/5 z-10 transition-colors duration-500 group-hover:bg-transparent" />
              <img loading="lazy" src="https://i.pinimg.com/736x/9e/25/c6/9e25c693919a3b8be0eeba445d278d90.jpg" className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" alt="Member" />
            </div>
            <div className="w-full p-8 md:p-10 flex flex-col justify-start relative bg-black flex-1 border-t border-white/10">
              <span className="font-cinzel text-6xl text-white/10 leading-none absolute top-4 left-4">"</span>
              <p className="font-inter text-[14px] text-white/80 leading-[1.8] mb-8 relative z-10">
                They don't teach this operating system in university. Unwavering focus, high-stakes networking, and actionable wealth strategies. I retired my parents at 24.
              </p>
              <div className="mt-auto flex flex-col gap-1 items-start">
                <span className="font-cinzel text-white text-sm font-bold tracking-wider uppercase">Leo S.</span>
                <span className="font-mono text-[#888] text-[10px] tracking-widest mb-4">MIAMI, USA</span>
                <div className="bg-white/10 border border-white/20 text-white font-mono text-[9px] tracking-widest px-3 py-1.5 rounded-[2px]">
                  FREE AT 24
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
